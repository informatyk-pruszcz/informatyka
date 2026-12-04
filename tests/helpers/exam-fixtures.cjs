const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const PASSWORD = 'fixture-only-2026'; // Jawny testowy ciąg, bez związku z hasłami szkoły.
const baseURL = () => (process.env.BASE_URL || 'http://127.0.0.1:4218/informatyka/').replace(/\/?$/, '/');
const read = (group, role) => fs.readFileSync(path.join(__dirname, '../fixtures/exam', `${group}-${role}.xlsx`));
function encrypt(key, bytes) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const data = Buffer.concat([cipher.update(bytes), cipher.final(), cipher.getAuthTag()]);
  return { iv:iv.toString('base64'), data:data.toString('base64') };
}
function fixtureSet(dataset) {
  const raw = crypto.randomBytes(32), salt = crypto.randomBytes(16);
  const wrap = crypto.pbkdf2Sync(PASSWORD, salt, 210000, 32, 'sha256');
  return {
    config: { version:1, dataset, round:'fixture-round', salt:salt.toString('base64'), ...encrypt(wrap, raw) },
    groups: Object.fromEntries([...'ABC'].map(group => [group, {version:1, ...encrypt(raw, read(group, 'Uczen'))}]))
  };
}
async function isolate(page, cloudSource) {
  const origin = new URL(baseURL()).origin;
  await page.route(/^https?:\/\//, route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.route('**/config.js*', route => route.fulfill({contentType:'text/javascript',body:'window.FIREBASE_CONFIG={projectId:"demo-fixtures"};'}));
  await page.route('**/cloud.js*', route => route.fulfill({contentType:'text/javascript',body:cloudSource}));
}
async function routeExam(page) {
  const code = fs.readFileSync(path.join(__dirname, '../../exam.js'), 'utf8');
  const dataset = code.match(/export const EXAM_SET='([^']+)'/)[1];
  const fixtures = fixtureSet(dataset);
  await page.route('**/sprawdziany/**', route => {
    const name = new URL(route.request().url()).pathname.split('/').pop();
    const group = name.match(/^grupa-([ABC])\.json$/)?.[1];
    const data = name === 'default.json' ? fixtures.config : fixtures.groups[group];
    return data ? route.fulfill({contentType:'application/json',body:JSON.stringify(data)}) : route.abort();
  });
  return fixtures;
}
module.exports = {PASSWORD, baseURL, read, isolate, routeExam};

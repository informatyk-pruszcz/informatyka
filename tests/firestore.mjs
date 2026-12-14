// Wyłącznie lokalny emulator projektu demonstracyjnego, bez danych szkoły.
import assert from 'node:assert/strict';

const project = 'demo-informatyka';
const base = 'http://127.0.0.1:8194';
const root = 'projects/' + project + '/databases/(default)/documents';
const contentDoc = root + '/school/content';
const examDoc = root + '/teacherExams/excel8-20261116/files/A';
const otherDoc = root + '/inne/test';
const uid = 'AGOOU43jEYaHaB5BCqw4wpWiqax1';

const part = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');

function token(user, emailVerified = true) {
  const now = Math.floor(Date.now() / 1000);
  return (
    part({ alg: 'none', typ: 'JWT' }) +
    '.' +
    part({
      iss: 'https://securetoken.google.com/' + project,
      aud: project,
      sub: user,
      user_id: user,
      email: 'nauczyciel@example.invalid',
      email_verified: emailVerified,
      iat: now,
      exp: now + 3600,
      auth_time: now,
      firebase: { sign_in_provider: 'google.com' }
    }) +
    '.'
  );
}

function authHeader(auth) {
  if (!auth) return {};
  if (auth === 'owner') return { Authorization: 'Bearer owner' };
  if (typeof auth === 'string') return { Authorization: 'Bearer ' + token(auth, true) };
  return { Authorization: 'Bearer ' + token(auth.uid, auth.emailVerified) };
}

function itemMap(id, title) {
  return {
    mapValue: {
      fields: {
        id: { stringValue: id },
        title: { stringValue: title }
      }
    }
  };
}

function arrayField(values) {
  return values.length ? { arrayValue: { values } } : { arrayValue: {} };
}

async function clearDb() {
  const res = await fetch(base + '/emulator/v1/' + root, { method: 'DELETE' });
  assert.equal(res.status, 200);
}

async function commitDoc(docPath, auth, fields, serverUpdatedAt = true) {
  const write = { update: { name: docPath, fields } };
  if (serverUpdatedAt) {
    write.updateTransforms = [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }];
  }
  return fetch(base + '/v1/' + root + ':commit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader(auth) },
    body: JSON.stringify({ writes: [write] })
  });
}

async function writeContent(auth, revision, items, opts = {}) {
  const fields = {
    version: { integerValue: opts.version ?? 1 },
    revision: { integerValue: revision },
    items: arrayField(items),
    ...(opts.extraFields || {})
  };
  if (opts.clientTimestamp) {
    fields.updatedAt = { timestampValue: opts.clientTimestamp };
  }
  return commitDoc(contentDoc, auth, fields, !opts.clientTimestamp);
}

async function getPath(path, auth = null) {
  return fetch(base + '/v1/' + path, { headers: authHeader(auth) });
}

async function deletePath(path, auth = null) {
  return fetch(base + '/v1/' + path, { method: 'DELETE', headers: authHeader(auth) });
}

await clearDb();

// 1. Odmowa zapisu anonimowego, innego UID oraz niezweryfikowanego e-maila nauczyciela.
assert.equal((await writeContent(null, 1, [itemMap('m1', 'x')])).status, 403);
assert.equal((await writeContent('inny-uid', 1, [itemMap('m1', 'x')])).status, 403);
assert.equal((await writeContent({ uid, emailVerified: false }, 1, [itemMap('m1', 'x')])).status, 403);

// 2. Walidacja schematu, typów, limitu rozmiaru i znacznika czasu przy create.
assert.equal((await writeContent(uid, 2, [itemMap('m1', 'zla-rewizja')])).status, 403);
assert.equal((await writeContent(uid, 1, [itemMap('m1', 'zla-wersja')], { version: 2 })).status, 403);
assert.equal(
  (await writeContent(uid, 1, [itemMap('m1', 'dodatkowe-pole')], { extraFields: { extra: { stringValue: 'x' } } })).status,
  403
);
assert.equal(
  (await writeContent(uid, 1, [itemMap('m1', 'zly-czas')], { clientTimestamp: '2026-01-01T00:00:00Z' })).status,
  403
);
assert.equal((await writeContent(uid, 1, [{ stringValue: 'nie-mapa' }])).status, 403);
const tooMany = Array.from({ length: 501 }, (_, idx) => itemMap('id-' + idx, 't'));
assert.equal((await writeContent(uid, 1, tooMany)).status, 403);

// 3. Poprawne utworzenie /school/content oraz get (publiczny) vs list (zablokowany).
assert.equal((await writeContent(uid, 1, [itemMap('m1', 'start')])).status, 200);
assert.equal((await getPath(contentDoc, null)).status, 200);
assert.equal((await getPath(root + '/school', null)).status, 403);
assert.equal((await getPath(root + '/school', uid)).status, 403);

// 4. Konflikt równoległej aktualizacji, przeskok rewizji oraz pusta lista items.
const updates = await Promise.all(['A', 'B'].map(title => writeContent(uid, 2, [itemMap('m1', title)])));
assert.deepEqual(updates.map(r => r.status).sort(), [200, 403]);
const saved = await (await getPath(contentDoc, null)).json();
assert.equal(saved.fields.revision.integerValue, '2');
assert.equal(
  saved.fields.items.arrayValue.values[0].mapValue.fields.title.stringValue,
  ['A', 'B'][updates.findIndex(r => r.ok)]
);
assert.equal((await writeContent(uid, 4, [itemMap('m1', 'przeskok')])).status, 403);
assert.equal((await writeContent(uid, 3, [])).status, 200);

// 5. Blokada usuwania /school/content.
assert.equal((await deletePath(contentDoc, null)).status, 403);
assert.equal((await deletePath(contentDoc, uid)).status, 403);

// 6. Zgodność ze starszym dokumentem /school/content bez pola revision (zgodność z cloud.js).
await clearDb();
assert.equal(
  (await commitDoc(contentDoc, 'owner', { version: { integerValue: 1 }, items: arrayField([]) }, false)).status,
  200
);
assert.equal((await writeContent(uid, 1, [itemMap('m1', 'migracja')])).status, 200);

// 7. Reguły /teacherExams/{dataset}/files/{group}: get tylko dla zweryfikowanego nauczyciela, list/write/delete zablokowane.
assert.equal(
  (await commitDoc(examDoc, 'owner', { version: { integerValue: 1 }, content: { stringValue: 'fixture' } }, false)).status,
  200
);
assert.equal((await getPath(examDoc, null)).status, 403);
assert.equal((await getPath(examDoc, 'inny-uid')).status, 403);
assert.equal((await getPath(examDoc, { uid, emailVerified: false })).status, 403);
assert.equal((await getPath(examDoc, uid)).status, 200);
assert.equal((await getPath(root + '/teacherExams/excel8-20261116/files', uid)).status, 403);
assert.equal(
  (await commitDoc(examDoc, uid, { version: { integerValue: 1 }, content: { stringValue: 'nadpisanie' } }, false)).status,
  403
);
assert.equal((await deletePath(examDoc, uid)).status, 403);

// 8. Jawna odmowa dla niedopasowanych ścieżek (default-deny).
assert.equal((await getPath(otherDoc, uid)).status, 403);
assert.equal((await commitDoc(otherDoc, uid, { x: { stringValue: '1' } }, false)).status, 403);

console.log(
  'OK: zweryfikowany zapis nauczyciela, odmowa innym UID/anonimowemu/niezweryfikowanemu e-mailowi, schemat i rewizje, brak delete/list, teacherExams oraz default-deny.'
);

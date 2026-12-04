// Read-only browser checks; local server disconnects production Firebase.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const {startServer}=await import('../scripts/serve.mjs');
 const server=await startServer();
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXE||(process.platform==='win32'?'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe':undefined),headless:true});
 try {
  const page=await browser.newPage();await page.goto(server.url);await page.locator('.grade-grid').waitFor();
  const result=await page.evaluate(async()=>{
   const {sanitize,embedURL}=await import('./core.js');
   return {html:sanitize('<script>alert(1)</script><img src="https://example.com/a.png" onerror="alert(1)"><a href="javascript:alert(1)">test</a><svg onload="alert(1)"></svg><base href="https://example.com/">'),embed:embedURL('https://evil.example/embed')};
  });
  assert(!/onerror|javascript:|<script|<svg|<base/.test(result.html));assert.equal(result.embed,'');
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://informatyk-pruszcz.github.io/informatyka/');
  assert.match(await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content'),/base-uri 'self'/);
  assert.equal((await page.request.get(server.url+'sitemap.xml')).status(),200);
  for(const path of ['html-lab/','python-lab/','klasa7/gimp-animacje.html']) assert.equal((await page.request.get(server.url+path)).status(),200);
  console.log('PASS: sanitizer XSS payloads, embed allowlist, canonical/CSP, sitemap and local pages.');
 } finally {await browser.close();await server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

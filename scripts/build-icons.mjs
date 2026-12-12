import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const ICONS_DIR = resolve(ROOT, 'icons');
const require = createRequire(resolve(ROOT, 'tests/package.json'));
const { chromium } = require('playwright');

function packIco(frames) {
  const count = frames.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type 1 = ICO
  header.writeUInt16LE(count, 4);

  const dir = Buffer.alloc(count * 16);
  let offset = 6 + dir.length;

  frames.forEach((frame, idx) => {
    const dim = frame.size >= 256 ? 0 : frame.size;
    const base = idx * 16;
    dir.writeUInt8(dim, base + 0);       // Width
    dir.writeUInt8(dim, base + 1);       // Height
    dir.writeUInt8(0, base + 2);         // Color count
    dir.writeUInt8(0, base + 3);         // Reserved
    dir.writeUInt16LE(1, base + 4);      // Color planes
    dir.writeUInt16LE(32, base + 6);     // Bits per pixel
    dir.writeUInt32LE(frame.png.length, base + 8);
    dir.writeUInt32LE(offset, base + 12);
    offset += frame.png.length;
  });

  return Buffer.concat([header, dir, ...frames.map(f => f.png)]);
}

function assertPngSize(buf, expectedSize, label) {
  if (buf.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
    throw new Error(`${label}: nieprawidłowy nagłówek PNG`);
  }
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  if (w !== expectedSize || h !== expectedSize) {
    throw new Error(`${label}: oczekiwano ${expectedSize}x${expectedSize}, otrzymano ${w}x${h}`);
  }
}

const svgRaw = readFileSync(resolve(ICONS_DIR, 'favicon.svg'), 'utf8');
const svgDataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgRaw);

const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const launchOpts = { headless: true };
if (process.env.BROWSER_EXE) launchOpts.executablePath = process.env.BROWSER_EXE;
else if (process.platform === 'win32' && existsSync(edge)) launchOpts.executablePath = edge;

const sizes = [16, 24, 32, 48, 64, 128, 180, 192, 256, 512];
const pngBySize = new Map();

const browser = await chromium.launch(launchOpts);
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });

  for (const size of sizes) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(
      `<!doctype html><style>html,body{margin:0;padding:0;width:${size}px;height:${size}px;background:transparent;overflow:hidden}img{display:block;width:${size}px;height:${size}px}</style><img src="${svgDataUrl}">`,
      { waitUntil: 'load' }
    );
    const png = await page.screenshot({ type: 'png', omitBackground: true });
    assertPngSize(png, size, `icon-${size}`);
    pngBySize.set(size, png);
  }

  // Maskable 512x512 (pełne tło #0f172a + bezpieczna strefa ~78%)
  await page.setViewportSize({ width: 512, height: 512 });
  await page.setContent(
    `<!doctype html><style>html,body{margin:0;padding:0;width:512px;height:512px;background:#0f172a;display:grid;place-items:center;overflow:hidden}img{display:block;width:396px;height:396px}</style><img src="${svgDataUrl}">`,
    { waitUntil: 'load' }
  );
  const maskable512 = await page.screenshot({ type: 'png', omitBackground: false });
  assertPngSize(maskable512, 512, 'icon-maskable-512');

  writeFileSync(resolve(ICONS_DIR, 'apple-touch-icon.png'), pngBySize.get(180));
  writeFileSync(resolve(ICONS_DIR, 'icon-192.png'), pngBySize.get(192));
  writeFileSync(resolve(ICONS_DIR, 'icon-512.png'), pngBySize.get(512));
  writeFileSync(resolve(ICONS_DIR, 'icon-maskable-512.png'), maskable512);

  const faviconIco = packIco([16, 32, 48].map(s => ({ size: s, png: pngBySize.get(s) })));
  writeFileSync(resolve(ROOT, 'favicon.ico'), faviconIco);

  const desktopIco = packIco([16, 24, 32, 48, 64, 128, 256].map(s => ({ size: s, png: pngBySize.get(s) })));
  writeFileSync(resolve(ICONS_DIR, 'desktop-shortcut.ico'), desktopIco);

  console.log('OK: wygenerowano i zweryfikowano ikony:');
  console.log('  PNG: icons/apple-touch-icon.png (180x180), icons/icon-192.png (192x192), icons/icon-512.png (512x512), icons/icon-maskable-512.png (512x512)');
  console.log(`  ICO: favicon.ico (${faviconIco.readUInt16LE(4)} ramki: 16, 32, 48 px, ${faviconIco.length} B)`);
  console.log(`  ICO: icons/desktop-shortcut.ico (${desktopIco.readUInt16LE(4)} ramek: 16–256 px, ${desktopIco.length} B)`);
} finally {
  await browser.close();
}

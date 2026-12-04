#!/usr/bin/env node
// Kontrola rozmiaru publikowanej witryny (limit GitHub Pages: 1 GB) oraz pojedynczych plików.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules', 'podglady']);
const WARN_TOTAL_MB = 300;
const FAIL_TOTAL_MB = 800;
const FAIL_SINGLE_MB = 25;

let totalBytes = 0;
let fileCount = 0;
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile()) {
      const size = fs.statSync(full).size;
      totalBytes += size;
      fileCount++;
      files.push({ rel: path.relative(root, full).replace(/\\/g, '/'), size });
    }
  }
}

walk(root);
files.sort((a, b) => b.size - a.size);

const totalMB = totalBytes / (1024 * 1024);
console.log(`Rozmiar witryny: ${totalMB.toFixed(2)} MB (${fileCount} plików, limit ostrzeżenia: ${WARN_TOTAL_MB} MB, limit blokady: ${FAIL_TOTAL_MB} MB)`);
console.log('Największe pliki:', files.slice(0, 5).map(f => `${f.rel} (${(f.size / (1024 * 1024)).toFixed(2)} MB)`).join(', '));

const oversized = files.filter(f => f.size > FAIL_SINGLE_MB * 1024 * 1024);
if (oversized.length) {
  console.error(`BŁĄD: Wykryto pliki przekraczające ${FAIL_SINGLE_MB} MB:`, oversized.map(f => f.rel).join(', '));
  process.exit(1);
}
if (totalMB > FAIL_TOTAL_MB) {
  console.error(`BŁĄD: Rozmiar witryny (${totalMB.toFixed(2)} MB) przekroczył próg ${FAIL_TOTAL_MB} MB (twardy limit GitHub Pages to 1 GB).`);
  process.exit(1);
}
if (totalMB > WARN_TOTAL_MB) {
  console.warn(`OSTRZEŻENIE: Rozmiar witryny (${totalMB.toFixed(2)} MB) przekroczył ${WARN_TOTAL_MB} MB — sprawdź duże zasoby binarne.`);
}
console.log('OK: Rozmiar witryny i pojedynczych plików mieści się bezpiecznie w limitach GitHub Pages.');

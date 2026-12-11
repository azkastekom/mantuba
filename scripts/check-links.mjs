// Memeriksa semua tautan internal (href/src) di dist/ menuju berkas yang ada. Jalankan setelah `npm run build`.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(DIST);

const exists = (path) => {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  const p = join(DIST, clean);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};

let bad = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const html2 = html.replace(/<script[\s\S]*?<\/script>/g, '');
  for (const [, url] of html2.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    if (url === '/' || url.startsWith('/#')) continue;
    if (!exists(url)) { bad++; console.error(`RUSAK  ${f.replace(DIST, '/')} → ${url}`); }
  }
  for (const [, id] of html2.matchAll(/href="#([^"]+)"/g)) {
    if (!html2.includes(`id="${id}"`)) { bad++; console.error(`ANCHOR ${f.replace(DIST, '/')} → #${id}`); }
  }
}
console.log(`${files.length} halaman diperiksa, ${bad} tautan rusak.`);
process.exit(bad ? 1 : 0);

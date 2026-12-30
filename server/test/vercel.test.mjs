// Uji langkah kirim-ke-Vercel memakai `npx` palsu (tidak menyentuh jaringan / akun Vercel).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, chmodSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadConfig } from '../lib/config.mjs';
import { deployVercel, vercelJson } from '../lib/build.mjs';

test('tanpa VERCEL_TOKEN, Vercel tidak aktif', () => {
  const root = mkdtempSync(join(tmpdir(), 'mantuba-v0-'));
  assert.equal(loadConfig({ MANTUBA_ROOT: root }).vercel, null);
  rmSync(root, { recursive: true, force: true });
});

test('vercel.json: tanpa build ulang, /admin diarahkan ke server backend', () => {
  const c = vercelJson({ adminUrl: 'https://admin.contoh.id' });
  assert.equal(c.framework, null);
  assert.equal(c.trailingSlash, true);
  assert.equal(c.redirects[0].destination, 'https://admin.contoh.id/admin/');
  assert.equal(vercelJson({ adminUrl: '' }).redirects, undefined);
});

test('deploy memanggil vercel deploy dist --prod, token disamarkan di log', async () => {
  const root = mkdtempSync(join(tmpdir(), 'mantuba-v1-'));
  const bin = join(root, 'bin'); mkdirSync(bin); mkdirSync(join(root, 'dist'));
  writeFileSync(join(bin, 'npx'), `#!/bin/sh\necho "$@" > "${join(root, 'args.txt')}"\nmkdir -p "${join(root, 'dist/.vercel')}"\necho "Production: https://mantuba-abc.vercel.app [3s]"\necho "token $6" >&2\n`);
  chmodSync(join(bin, 'npx'), 0o755);
  const old = process.env.PATH; process.env.PATH = `${bin}:${old}`;
  try {
    const cfg = loadConfig({ MANTUBA_ROOT: root, VERCEL_TOKEN: 'tok-rahasia-123', ADMIN_URL: 'https://admin.contoh.id/' });
    const r = await deployVercel(cfg, { info() {}, error() {} });
    assert.equal(r.ok, true);
    assert.equal(r.url, 'https://mantuba-abc.vercel.app');
    assert.ok(!r.output.includes('tok-rahasia-123'));
    const args = readFileSync(join(root, 'args.txt'), 'utf8');
    assert.match(args, /vercel@\S+ deploy \S+\/dist --prod --yes --token tok-rahasia-123 --project mantuba --create-if-missing/);
    assert.ok(!existsSync(join(root, 'dist/.vercel')));
    assert.equal(JSON.parse(readFileSync(join(root, 'dist/vercel.json'), 'utf8')).redirects[0].destination, 'https://admin.contoh.id/admin/');
  } finally { process.env.PATH = old; rmSync(root, { recursive: true, force: true }); }
});

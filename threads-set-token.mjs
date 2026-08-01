#!/usr/bin/env node
// Pasang token Threads baru ke .env setelah divalidasi ke API.
// Scope melekat saat token dibuat, jadi token harus diganti (bukan di-refresh)
// setiap kali permission baru ditambahkan di App Dashboard.
//
//   node threads-set-token.mjs THAAxxxxx...

import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const token = process.argv[2]?.trim();

if (!token) {
  console.error('Pemakaian: node threads-set-token.mjs <ACCESS_TOKEN>');
  process.exit(1);
}

const res = await fetch(
  `https://graph.threads.net/v1.0/debug_token?input_token=${token}&access_token=${token}`,
  { headers: { connection: 'close' } },
);
const body = await res.json();

if (!res.ok || !body.data?.is_valid) {
  console.error(`Token ditolak: ${body.error?.message ?? 'tidak valid'}`);
  process.exitCode = 1;
} else {
  const scopes = body.data.scopes ?? [];
  console.log(`Token valid (app: ${body.data.application ?? '-'})`);
  console.log(`Scope (${scopes.length}): ${scopes.join(', ')}`);

  if (!scopes.includes('threads_keyword_search')) {
    console.warn('\nPeringatan: masih tanpa threads_keyword_search — pencarian loker belum bisa jalan.');
  }

  const path = '.env';
  const line = `THREADS_ACCESS_TOKEN=${token}`;
  const current = existsSync(path) ? readFileSync(path, 'utf8') : '';

  const next = /^THREADS_ACCESS_TOKEN=.*$/m.test(current)
    ? current.replace(/^THREADS_ACCESS_TOKEN=.*$/m, line)
    : `${current.trimEnd()}\n${line}\n`;

  writeFileSync(path, next);
  console.log(`\nTersimpan ke ${path}`);
}

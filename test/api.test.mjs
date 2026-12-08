// Run with: npm test. Uses a temporary database file, so the server can be restarted on the same data.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const PORT = 3978;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gamehub-api-'));
const DB_PATH = path.join(dir, 'test.sqlite');
let server;
let cookie;

const start = async () => {
  server = spawn(process.execPath, [fileURLToPath(new URL('../server.js', import.meta.url))], { env: { ...process.env, PORT, DB_PATH } });
  await once(server.stdout, 'data');
};
const stop = async () => {
  server.kill();
  await once(server, 'exit');
};
const post = (action, body) => fetch(`http://localhost:${PORT}/api/${action}`, { method: 'POST', headers: { cookie }, body: JSON.stringify(body) });
const row = (sql, ...values) => {
  const db = new DatabaseSync(DB_PATH);
  try { return db.prepare(sql).get(...values); } finally { db.close(); }
};

before(async () => {
  await start();
  const res = await post('auth/login', { identity: 'rohit', password: 'test123!' });
  cookie = res.headers.get('set-cookie').split(';')[0];
});
after(async () => {
  await stop();
  fs.rmSync(dir, { recursive: true, force: true });
});

test('an employee cannot be saved without a name', async () => {
  const { id, name } = row("SELECT id, name FROM users WHERE username = 'sumit'");
  for (const blank of ['', '   ', undefined]) {
    assert.equal((await post('users/save', { id, name: blank, role: 'staff', permissions: [] })).status, 400);
  }
  assert.equal(row('SELECT name FROM users WHERE id = ?', id).name, name);
  assert.equal((await post('users/save', { id, name: 'New Name', role: 'staff', permissions: [] })).status, 200);
  assert.equal(row('SELECT name FROM users WHERE id = ?', id).name, 'New Name');
});

test('a restart keeps the games that staff changed', async () => {
  const game = row("SELECT * FROM games WHERE title = 'Elden Ring'");
  const { n } = row('SELECT COUNT(*) AS n FROM games');
  assert.equal((await post('games/save', { ...game, price: 49.99, platforms: 'PC', active: true })).status, 200);
  assert.equal((await post('games/save', { title: 'Game without a cover', price: 5 })).status, 200);
  await stop();
  await start();
  const after = row('SELECT * FROM games WHERE id = ?', game.id);
  assert.deepEqual([after.price, after.platforms], [49.99, 'PC']);
  assert.equal(row("SELECT active FROM games WHERE title = 'Game without a cover'").active, 1);
  assert.equal(row('SELECT COUNT(*) AS n FROM games').n, n + 1);
});

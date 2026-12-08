// Run with: npm test. Starts the server on a spare port with an in-memory database.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';

const PORT = 3977;
const base = `http://localhost:${PORT}/api/demo-pay`;
let server;

const call = async (path, body) => {
  const res = await fetch(base + path, body && { method: 'POST', body: JSON.stringify(body) });
  return { code: res.status, ...(await res.json()) };
};
const create = (amount = 20) => call('', { orderId: 'ORD-5000', amount, method: 'eSewa' });

before(async () => {
  server = spawn(process.execPath, [fileURLToPath(new URL('../server.js', import.meta.url))], {
    env: { ...process.env, PORT, DB_PATH: ':memory:', PUBLIC_URL: 'http://store.test' },
  });
  await once(server.stdout, 'data');
});
after(() => server.kill());

test('correct PIN pays once and takes the balance once', async () => {
  const p = await create();
  assert.equal(p.status, 'waiting');
  assert.equal(p.url, `http://store.test/pay.html#${p.token}`);
  const paid = await call(`/${p.token}/pay`, { pin: '1234' });
  assert.equal(paid.status, 'paid');
  assert.match(paid.reference, /^DW-/);
  const again = await call(`/${p.token}/pay`, { pin: '1234' });
  assert.deepEqual([again.reference, again.balance], [paid.reference, paid.balance]);
  assert.equal((await call(`/${p.token}/cancel`, {})).status, 'paid');
});

test('wrong PIN fails and cannot be retried on the same QR code', async () => {
  const p = await create();
  assert.equal((await call(`/${p.token}/pay`, { pin: '12' })).code, 400);
  assert.equal((await call(`/${p.token}/pay`, { pin: '9999' })).status, 'failed');
  assert.equal((await call(`/${p.token}/pay`, { pin: '1234' })).status, 'failed');
});

test('too little balance fails', async () => {
  const p = await create(99999);
  assert.match((await call(`/${p.token}/pay`, { pin: '1234' })).reason, /balance/);
});

test('cancelled, unknown and invalid payments are refused', async () => {
  const p = await create();
  await call(`/${p.token}/cancel`, {});
  assert.equal((await call(`/${p.token}/pay`, { pin: '1234' })).status, 'cancelled');
  assert.equal((await call('/nope')).code, 404);
  assert.equal((await create(-5)).code, 400);
  assert.equal((await create('abc')).code, 400);
});

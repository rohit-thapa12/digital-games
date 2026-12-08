// Runs the part of public/app.js that loads saved data, without the page itself.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
const code = source.slice(0, source.indexOf('let state = loadState()')) + source.match(/^function genKey[\s\S]*?^}/m)[0];

function load(saved, session) {
  const context = vm.createContext({
    structuredClone,
    document: { querySelector: () => null },
    localStorage: { getItem: () => (saved ? JSON.stringify(saved) : null) },
    sessionStorage: { getItem: () => session ?? null },
  });
  return JSON.parse(vm.runInContext(`${code}\nJSON.stringify(loadState())`, context));
}

function checkKeys(s) {
  assert.equal(new Set(s.keys.map((k) => k.code)).size, s.keys.length, 'key codes are unique');
  for (const g of s.games) assert.equal(s.keys.filter((k) => k.gameId === g.id && !k.orderId).length, g.stock, g.title);
  for (const k of s.keys) assert.ok(s.suppliers.some((x) => x.id === k.supplierId));
}

test('a new store has one traceable key per item in stock', () => {
  const s = load();
  checkKeys(s);
  assert.equal(s.keys.filter((k) => k.orderId === 'ORD-4821').length, 2);
  assert.equal(s.keys.filter((k) => k.orderId === 'ORD-4820').length, 1);
});

test('an older save is upgraded without losing its data', () => {
  const old = load();
  for (const name of ['keys', 'suppliers', 'categories', 'platforms']) delete old[name];
  old.employees = [{ id: 4, name: 'ashwnairai', email: 'ashwani@gamehub.io', role: 'Moderator', status: 'Active' }];
  old.notifications = ['Order #ORD-1 paid', 'Sale!'];
  old.soldKeysTotal = 200;
  old.games[0].price = 12.5;
  const s = load(old);
  checkKeys(s);
  assert.equal(s.games[0].price, 12.5);
  assert.ok(s.keys.some((k) => k.code === 'ELDR-88A1-4F2C' && k.orderId === 'ORD-4821'));
  assert.equal(s.employees[0].name, 'Ashwani');
  assert.deepEqual(s.employees[0].permissions, ['games', 'orders']);
  assert.deepEqual(s.notifications.map((n) => n.to), ['orders', 'customer']);
  assert.deepEqual(load(s).keys, s.keys, 'a second load changes nothing');
});

test('a built-in game released after a save arrives with its keys', () => {
  const old = load();
  const added = old.games.find((g) => g.id === old.catalogMax);
  old.games = old.games.filter((g) => g !== added);
  old.keys = old.keys.filter((k) => k.gameId !== added.id);
  old.catalogMax -= 1;
  const s = load(old);
  checkKeys(s);
  assert.equal(s.keys.filter((k) => k.gameId === added.id).length, added.stock);
});

test('only active employees get staff access', () => {
  const s = load();
  assert.equal(load(s).role, 'Customer');
  assert.equal(load(s, 'owner').role, 'Admin');
  assert.equal(load(s, '2').role, 'Staff');
  s.employees.find((e) => e.id === 2).status = 'Inactive';
  assert.equal(load(s, '2').role, 'Customer');
  assert.equal(load({ ...s, role: 'Admin' }).role, 'Customer', 'a saved role is ignored');
});

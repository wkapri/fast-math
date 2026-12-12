// Run: node test.js
const assert = require('assert');
const html = require('fs').readFileSync(__dirname + '/index.html', 'utf8');
const src = html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const L = new Function(src + 'return {factKey, pool, status, weight, nextFact, SLOW_MS};')();

assert.strictEqual(L.factKey(5, 2), L.factKey(2, 5));
assert.strictEqual(L.pool([1]).length, 10);
assert.strictEqual(L.pool([2, 5]).length, 19); // 2x5 counted once

const known = { n: 1, ok: 1, right: true, ms: 1000 };
const slow = { n: 1, ok: 1, right: true, ms: L.SLOW_MS + 1 };
const missed = { n: 1, ok: 0, right: false };
assert.strictEqual(L.status(undefined), 'new');
assert.strictEqual(L.status(known), 'known');
assert.strictEqual(L.status(slow), 'learning');
assert.strictEqual(L.status(missed), 'learning');
assert(L.weight(missed) > L.weight(slow) && L.weight(slow) > L.weight(known));
assert(L.weight(known) > 0);

const pool = L.pool([2]);
// never repeats back to back
for (let i = 0, prev = null; i < 500; i++) {
  const k = L.nextFact(pool, {}, prev, [], i, Math.random);
  assert.notStrictEqual(k, prev);
  assert(pool.includes(k));
  prev = k;
}
// missed fact returns when due, not before
const retry = [{ key: '2x7', due: 3 }];
assert.notStrictEqual(L.nextFact(pool, {}, null, retry, 2, () => 0), '2x7');
assert.strictEqual(retry.length, 1);
assert.strictEqual(L.nextFact(pool, {}, null, retry, 3, () => 0), '2x7');
assert.strictEqual(retry.length, 0);

console.log('ok');

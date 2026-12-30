const test = require('node:test');
const assert = require('node:assert');
const {positionSize} = require('../calc.js');
const base = {pair:'EURUSD', balance:10000, riskPct:1, entry:1.1, stop:1.095, target:1.11};

test('EURUSD: 1% of $10,000 with a 50 pip stop is 0.20 lots', () => {
  const r = positionSize(base);
  assert.strictEqual(r.lots, 0.2);
  assert.ok(Math.abs(r.loss - 100) < 1e-6);
  assert.ok(Math.abs(r.rewardRisk - 2) < 1e-6);
});
test('USDJPY converts yen risk to dollars and never exceeds budget', () => {
  const r = positionSize({...base, pair:'USDJPY', entry:150, stop:149.5, target:0});
  assert.strictEqual(r.lots, 0.29);
  assert.ok(r.loss <= r.budget);
});
test('gold uses a 100 oz contract', () => {
  const r = positionSize({...base, pair:'XAUUSD', entry:2000, stop:1990, target:0});
  assert.strictEqual(r.lots, 0.1);
});
test('small account returns zero lots', () => {
  assert.strictEqual(positionSize({...base, balance:100}).lots, 0);
});
test('rejects a target on the wrong side', () => {
  assert.throws(() => positionSize({...base, target:1.09}));
});

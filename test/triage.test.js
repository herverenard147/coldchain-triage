const test = require('node:test');
const assert = require('node:assert');
const { triage } = require('../src/triage');

const base = { site: 'Abidjan-1', tempC: 3, product: 'fish', minutesAbove: 10, powerOk: true };

test('within limit is Low and asks for no action', () => {
  const r = triage({ ...base, tempC: 1.5 });
  assert.strictEqual(r.priority, 'Low');
  assert.deepStrictEqual(r.actions, ['No action: temperature within limit']);
});

test('small recent excess is Medium', () => {
  assert.strictEqual(triage(base).priority, 'Medium');
});

test('power failure is always Highest when above limit', () => {
  const r = triage({ ...base, powerOk: false });
  assert.strictEqual(r.priority, 'Highest');
  assert.ok(r.actions[0].includes('power'));
});

test('long excess is High then Highest', () => {
  assert.strictEqual(triage({ ...base, minutesAbove: 60 }).priority, 'High');
  assert.strictEqual(triage({ ...base, minutesAbove: 120 }).priority, 'Highest');
});

test('large excess is Highest', () => {
  assert.strictEqual(triage({ ...base, tempC: 8 }).priority, 'Highest');
});

test('invalid input returns errors instead of throwing', () => {
  const r = triage({ site: '', tempC: 'x', product: 'cheese', minutesAbove: -1, powerOk: 'yes' });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.errors.length, 5);
  assert.strictEqual(triage(null).ok, false);
});

const test = require('node:test');
const assert = require('node:assert');
const { buildIssue } = require('../src/issue');

const alert = { site: 'Abidjan Marché 1', tempC: 9, product: 'fish', minutesAbove: 30, powerOk: false };

test('builds a Jira issue body with priority, labels and ADF description', () => {
  const r = buildIssue(alert, 'COLD');
  assert.strictEqual(r.ok, true);
  const f = r.body.fields;
  assert.strictEqual(f.project.key, 'COLD');
  assert.strictEqual(f.priority.name, 'Highest');
  assert.deepStrictEqual(f.labels, ['cold-chain', 'site-abidjan-march-1']);
  assert.strictEqual(f.description.type, 'doc');
  assert.strictEqual(f.description.version, 1);
  const list = f.description.content.find((n) => n.type === 'bulletList');
  assert.ok(list.content.length >= 2);
  assert.ok(f.summary.length <= 255);
});

test('rejects a bad project key and bad alerts without throwing', () => {
  assert.strictEqual(buildIssue(alert, 'cold').ok, false);
  assert.strictEqual(buildIssue(alert, undefined).ok, false);
  assert.strictEqual(buildIssue({ ...alert, product: 'x' }, 'COLD').ok, false);
});

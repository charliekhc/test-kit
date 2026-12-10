const { test } = require('node:test');
const assert = require('node:assert/strict');
const { matches } = require('./secret-scan.cjs');

test('scan detects sensitive markers and reports their line', () => {
  assert.deepEqual(matches('example', 'ordinary\n' + 'SEC' + 'RET=value'), [2]);
  assert.deepEqual(matches('example', 'ordinary'), []);
});

test('the documented scan command is exempt only at its exact location', () => {
  const command = 'rg -n "' + ['SEC' + 'RET', 'TO' + 'KEN', 'PASS' + 'WORD', 'PRIVATE' + ' KEY', 'BEGIN' + ' RSA', 'BEGIN' + ' OPENSSH'].join('|') + '" .';
  assert.deepEqual(matches('agents/PROJECT.md', command), []);
  assert.deepEqual(matches('elsewhere', command), [1]);
  assert.deepEqual(matches('agents/PROJECT.md', command + ' extra'), [1]);
});

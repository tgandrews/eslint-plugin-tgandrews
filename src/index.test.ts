import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Linter } from 'eslint';
import { configs } from './index';

test('recommended registers the separate exports rule', () => {
  const linter = new Linter();
  const messages = linter.verify('export default { first, second };', configs.recommended);
  const ids = messages.map((message) => message.ruleId);
  assert.deepEqual(ids, ['tgandrews/prefer-separate-exports']);
});

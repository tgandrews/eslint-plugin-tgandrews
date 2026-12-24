import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Linter } from 'eslint';
import plugin from '../src';

export default function checkRule(rule: keyof typeof plugin.rules, cases: [string, string[]][]) {
  const ruleId = `tgandrews/${rule}`;
  const config: Linter.Config = { plugins: { tgandrews: plugin }, rules: { [ruleId]: 'error' } };
  for (const [source, expected] of cases) {
    test(`${rule} with ${source}`, () => {
      const linter = new Linter();
      const messages = linter.verify(source, config);
      const actual = messages.map(({ ruleId, messageId }) => [ruleId, messageId]);
      const wanted = expected.map((messageId) => [ruleId, messageId]);
      assert.deepEqual(actual, wanted);
    });
  }
}

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Linter, type ESLint } from 'eslint';
import * as tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import hooks from 'eslint-plugin-react-hooks';
import { configs } from './index';

function lint(source: string, config: Linter.Config[], filename = 'example.js') {
  const linter = new Linter();
  const messages = linter.verify(source, config, { filename });
  for (const message of messages) assert.equal(message.fatal ?? false, false, message.message);
  for (const message of messages) assert.equal(message.severity, 2, message.message);
  return messages.map((message) => message.ruleId).sort();
}

test('recommended rejects complex expressions and dynamic execution', () => {
  const source = `
    var value = condition ? first : second;
    eval(value);
    setTimeout('work()', 0);
    new Function('return 1');
    function save() { return (value = 1); }
    (first(), second());
    save(read());
    date.setDate(1);
    let empty = null;
    export default { first, second };
  `;
  const config: Linter.Config[] = [
    { languageOptions: { globals: { setTimeout: 'readonly' } } },
    ...configs.recommended,
  ];
  const ids = lint(source, config);
  assert.deepEqual(ids, [
    'no-eval',
    'no-implied-eval',
    'no-new-func',
    'no-return-assign',
    'no-sequences',
    'no-ternary',
    'no-var',
    'tgandrews/no-call-argument',
    'tgandrews/no-date-mutation',
    'tgandrews/prefer-separate-exports',
    'tgandrews/prefer-undefined',
  ]);
});

test('testing only applies to test files', () => {
  const source = 'expect(getByText("Done")).toBeTruthy();';
  const production = lint(source, configs.testing);
  assert.deepEqual(production, []);
  for (const filename of ['home.test.jsx', 'src/home.spec.tsx', '__tests__/home.js']) {
    const ids = lint(source, configs.testing, filename);
    assert.deepEqual(ids, ['tgandrews/no-redundant-presence-assertion']);
  }
});

test('TypeScript and React compose with plugins already registered by the application', () => {
  const config: Linter.Config[] = [
    {
      plugins: { 'react-hooks': { rules: hooks.rules } },
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    },
    {
      files: ['**/*.ts'],
      plugins: { '@typescript-eslint': tsPlugin as unknown as ESLint.Plugin },
      languageOptions: { parser: tsParser },
    },
    ...configs.recommended,
    ...configs.typescript,
    ...configs.react,
    ...configs.testing,
  ];
  const source = `
    const work = async () => {};
    work();
    const callback: () => void = work;
    async function run() { await 42; }
  `;
  const ids = lint(source, config, 'fixtures/example.ts');
  assert.deepEqual(ids, [
    '@typescript-eslint/await-thenable',
    '@typescript-eslint/no-floating-promises',
    '@typescript-eslint/no-misused-promises',
  ]);
  const render = lint('function Component() { return <span>{Date.now()}</span>; }', config);
  assert.deepEqual(render, ['react-hooks/purity']);
  const clean = lint('const title = "Hello";', config, 'header.test.js');
  assert.deepEqual(clean, []);
});

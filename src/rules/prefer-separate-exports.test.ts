import checkRule from '../../test-support/check-rule';

checkRule('prefer-separate-exports', [
  ['export default () => {}', []],
  ['export default { foo }', []],
  ['export const foo = 1; export const bar = 2;', []],
  ['export default { foo, bar }', ['separate']],
]);

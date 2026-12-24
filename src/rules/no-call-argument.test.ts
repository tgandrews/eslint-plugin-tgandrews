import checkRule from '../../test-support/check-rule';

checkRule('no-call-argument', [
  ['const value = read(); save(value);', []],
  ['const values = source.map(x => clean(x));', []],
  ['getStore().refresh();', []],
  ['save(read());', ['extract']],
  ['a(b(c(x)));', ['extract', 'extract']],
  ['store.set(key, JSON.stringify(value));', ['extract']],
]);

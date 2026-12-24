import checkRule from '../../test-support/check-rule';

checkRule('prefer-undefined', [
  ['let value; value = undefined;', []],
  ['const saved = { value: null }; saved.value = null;', []],
  ['function read(data) { if (data === null) return null; }', []],
  ['const value = null;', ['absent']],
  ['value = null;', ['absent']],
  ['timer.current = null;', ['absent']],
  ['const [value] = useState(null);', ['absent']],
  ['const ref = React.useRef(null);', ['absent']],
]);

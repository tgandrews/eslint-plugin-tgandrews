import * as parser from '@typescript-eslint/parser';
import { configs } from './src';

export default [
  { ignores: ['dist/**'] },
  { files: ['**/*.ts'], languageOptions: { parser } },
  ...configs.recommended,
  ...configs.testing,
];

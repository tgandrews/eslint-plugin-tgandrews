import noDateMutation from './rules/no-date-mutation';
import noRedundantPresenceAssertion from './rules/no-redundant-presence-assertion';
import noCallArgument from './rules/no-call-argument';
import preferUndefined from './rules/prefer-undefined';
import preferSeparateExports from './rules/prefer-separate-exports';
import type { Linter } from 'eslint';
import { name, version } from '../package.json';

const plugin = {
  meta: { name, version },
  rules: {
    'no-call-argument': noCallArgument,
    'no-date-mutation': noDateMutation,
    'no-redundant-presence-assertion': noRedundantPresenceAssertion,
    'prefer-separate-exports': preferSeparateExports,
    'prefer-undefined': preferUndefined,
  },
};

const configs: Record<'recommended' | 'testing' | 'typescript' | 'react', Linter.Config[]> = {
  recommended: [
    {
      name: 'tgandrews/recommended',
      plugins: { tgandrews: plugin },
      rules: {
        'no-ternary': 'error',
        'no-eval': 'error',
        'no-implied-eval': 'error',
        'no-new-func': 'error',
        'no-var': 'error',
        'no-return-assign': ['error', 'always'],
        'no-sequences': ['error', { allowInParentheses: false }],
        'tgandrews/no-call-argument': 'error',
        'tgandrews/no-date-mutation': 'error',
        'tgandrews/prefer-separate-exports': 'error',
        'tgandrews/prefer-undefined': 'error',
      },
    },
  ],
  typescript: [
    {
      name: 'tgandrews/typescript',
      files: ['**/*.{ts,tsx,mts,cts}'],
      languageOptions: { parserOptions: { projectService: true } },
      rules: {
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/no-misused-promises': 'error',
        '@typescript-eslint/await-thenable': 'error',
      },
    },
  ],
  react: [
    {
      name: 'tgandrews/react',
      rules: {
        'react-hooks/refs': 'error',
        'react-hooks/set-state-in-effect': 'error',
        'react-hooks/purity': 'error',
      },
    },
  ],
  testing: [
    {
      name: 'tgandrews/testing',
      files: [
        '**/*.{spec,test}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
        '**/__tests__/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
      ],
      plugins: { tgandrews: plugin },
      rules: {
        'tgandrews/no-redundant-presence-assertion': 'error',
      },
    },
  ],
};

const tgandrews: typeof plugin & { configs: typeof configs } = Object.assign(plugin, { configs });
export = tgandrews;

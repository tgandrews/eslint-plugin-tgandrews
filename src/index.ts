import preferSeparateExports from './rules/prefer-separate-exports';
import type { Linter } from 'eslint';
import { name, version } from '../package.json';

const plugin = {
  meta: { name, version },
  rules: {
    'prefer-separate-exports': preferSeparateExports,
  },
};

const configs: Record<'recommended', Linter.Config[]> = {
  recommended: [
    {
      name: 'tgandrews/recommended',
      plugins: { tgandrews: plugin },
      rules: {
        'tgandrews/prefer-separate-exports': 'error',
      },
    },
  ],
};

const tgandrews: typeof plugin & { configs: typeof configs } = Object.assign(plugin, { configs });
export = tgandrews;

# eslint-plugin-tgandrews

Version 2 provides flat config arrays for ESLint 9 and 10. The package ships compiled CommonJS and TypeScript declarations. ESLint is its only runtime peer dependency.

## Install

```sh
pnpm add -D eslint eslint-plugin-tgandrews
```

For JavaScript, use the recommended preset in `eslint.config.cjs`.

```js
const { configs } = require('eslint-plugin-tgandrews');

module.exports = [...configs.recommended];
```

## Compose with Expo

The TypeScript and React presets use the parser and plugins registered by the application. Expo already supplies them.

```js
const expo = require('eslint-config-expo/flat');
const { configs } = require('eslint-plugin-tgandrews');

module.exports = [
  ...expo,
  ...configs.recommended,
  ...configs.typescript,
  ...configs.react,
  ...configs.testing,
];
```

| Preset        | Scope and requirements                                                                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `recommended` | Registers `tgandrews` and enforces readable expressions, immutable dates, separate exports and `undefined` for absent local values.                        |
| `typescript`  | Enables type-aware promise checks in TS, TSX, MTS and CTS. Requires a TypeScript project, `@typescript-eslint/parser` and the `@typescript-eslint` plugin. |
| `react`       | Checks render purity, refs and state updates in effects. Requires the `react-hooks` plugin with these rules, such as version 7.                            |
| `testing`     | Flags redundant presence checks around Testing Library queries in test and spec files and under `__tests__`.                                               |

The date rule identifies setters by method name. The local-value rule permits comparisons against `null` and explicit `null` fields in stored records.

## Migrating from 1.x

Replace the legacy `plugin:tgandrews/recommended` entry with the spread shown above. To keep only the original export rule, register the plugin directly.

```js
const tgandrews = require('eslint-plugin-tgandrews');

module.exports = [
  {
    plugins: { tgandrews },
    rules: { 'tgandrews/prefer-separate-exports': 'error' },
  },
];
```

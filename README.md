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

The recommended preset flags default exports of object literals with multiple properties. Export those properties separately so consumers can import them by name.

## Migrating from 1.x

Replace the legacy `plugin:tgandrews/recommended` entry with the spread shown above.

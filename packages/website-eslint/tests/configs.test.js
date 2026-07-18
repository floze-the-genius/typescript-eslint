import { expect, it } from 'vitest';

import websiteESLint from '../src/index.js';

it('composes playground defaults with extended typescript-eslint configs', () => {
  const extendedConfig =
    websiteESLint.configs['@typescript-eslint/flat/recommended-type-checked'];
  const configWithoutRules = (
    Array.isArray(extendedConfig) ? extendedConfig : [extendedConfig]
  ).map(config => ({ ...config, rules: {} }));
  const verifyWithPlugin = plugin =>
    websiteESLint.createLinter().verify(
      'const value: string = "value";',
      [
        {
          plugins: {
            '@typescript-eslint': plugin,
          },
        },
        ...configWithoutRules,
      ],
      'input.ts',
    );

  expect(() => verifyWithPlugin({ rules: websiteESLint.rules })).toThrow(
    'Cannot redefine plugin "@typescript-eslint"',
  );
  expect(() => verifyWithPlugin(websiteESLint.plugin)).not.toThrow();
});

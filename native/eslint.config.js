const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  // Do exemplo, só o que é dele: a cópia das peças já é conferida em `src`.
  { ignores: ['exemplo/{android,ios,modules,.expo,node_modules}/**', 'exemplo/src/blipen-ui/**', 'modulos/**'] },
  { files: ['**/__tests__/**'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
  { files: ['jest.*.js'], languageOptions: { globals: { jest: 'readonly' } } },
  { files: ['scripts/**/*.mjs'], languageOptions: { globals: { Buffer: 'readonly', process: 'readonly', console: 'readonly' } } },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      // Cor sai sempre dos valores gerados. Os arquivos gerados são o único lugar com cor escrita.
      'no-restricted-syntax': ['error', {
        selector: 'Literal[value=/^(#[0-9a-fA-F]{3,8}|(rgb|hsl)a?\\(.*)$/]',
        message: 'Cor vem de src/base/tokens.ts ou src/base/pecas.ts.',
      }],
      'no-console': 'error',
    },
  },
  { files: ['src/base/tokens.ts', 'src/base/pecas.ts'], rules: { 'no-restricted-syntax': 'off' } },
  // Num teste, a cor é o dado de entrada da conta.
  { files: ['src/**/__tests__/**'], rules: { 'no-restricted-syntax': 'off' } },
]);

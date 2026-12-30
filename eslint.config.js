import js from '@eslint/js';
import globals from 'globals';

export default [
    // chess.js is kept as its author wrote it
    { ignores: ['dist/', 'src/utils/chess.js', 'bench/node_modules/', 'coverage/'] },
    js.configs.recommended,
    {
        languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: { ...globals.browser, process: 'readonly' } },
        rules: { 'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], eqeqeq: ['error', 'always', { null: 'ignore' }] }
    },
    { files: ['tests/**', 'config/**', 'bench/**', '*.config.js'], languageOptions: { globals: { ...globals.node, ...globals.jest } } }
];

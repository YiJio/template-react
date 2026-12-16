// packages
import js from '@eslint/js';
import hooks from 'eslint-plugin-react-hooks';
import refresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default [
	{ ignores: ['dist'] },
	js.configs.recommended,
	{
		files: ['**/*.{js,jsx}'],
		languageOptions: {
			globals: globals.browser,
			parserOptions: { ecmaFeatures: { jsx: true } },
		},
		plugins: { 'react-hooks': hooks, 'react-refresh': refresh },
		rules: {
			...hooks.configs.recommended.rules,
			'react-refresh/only-export-components': 'warn',
		},
	},
];

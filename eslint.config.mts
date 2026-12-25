import { fileURLToPath } from 'node:url';
import { defineConfig, globalIgnores } from 'eslint/config';
import obsidianmd from 'eslint-plugin-obsidianmd';
import globals from 'globals';

const tsconfigRootDir = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(
	{
		languageOptions: {
			globals: {
				...globals.browser,
				activeDocument: 'readonly',
				activeWindow: 'readonly',
			},
			parserOptions: {
				projectService: {
					allowDefaultProject: [
						'eslint.config.mts',
						'manifest.json',
						'tsconfig.test.json',
					],
				},
				tsconfigRootDir,
				extraFileExtensions: ['.json'],
			},
		},
	},
	...obsidianmd.configs.recommended,
	{
		files: ['tests/**/*.ts'],
		languageOptions: {
			parserOptions: {
				projectService: false,
				project: './tsconfig.test.json',
			},
		},
		rules: {
			'import/no-nodejs-modules': 'off',
			'obsidianmd/no-nodejs-modules': 'off',
			'obsidianmd/prefer-active-doc': 'off',
			'@typescript-eslint/no-floating-promises': 'off',
		},
	},
	globalIgnores([
		'.maintainer/**',
		'.tmp',
		'node_modules',
		'dist',
		'docs-site/.vitepress/**',
		'build-tests',
		'tests/helpers/prepare-obsidian-runtime.mjs',
		'demo-vault',
		'esbuild.config.mjs',
		'eslint.config.js',
		'eslint.obsidian.config.mjs',
		'scripts/validate-docs-sitemap.mjs',
		'version-bump.mjs',
		'versions.json',
		'main.js',
	]),
);

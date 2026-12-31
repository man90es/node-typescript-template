import { defineConfig } from "eslint/config"
import js from "@eslint/js"
import stylistic from "@stylistic/eslint-plugin"
import tseslint from "typescript-eslint"

export default defineConfig([
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ["**/*.{ts,tsx,mts,cts}"],
		plugins: {
			"@stylistic": stylistic,
		},
		languageOptions: {
			parser: tseslint.parser,
		},
		rules: {
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					args: "after-used",
					argsIgnorePattern: "^_",
					caughtErrorsIgnorePattern: "^_",
					ignoreRestSiblings: true,
					vars: "all",
					varsIgnorePattern: "^_",
				},
			],
			camelcase: "error",
			curly: "error",
			"dot-notation": "error",
			eqeqeq: "error",
			"func-style": ["error", "declaration"],
			"no-console": "error",
			"no-eval": "error",
			"no-extra-boolean-cast": "error",
			"no-lonely-if": "error",
			"no-mixed-operators": "off",
			"prefer-const": [
				"error",
				{
					destructuring: "any",
					ignoreReadBeforeAssign: false,
				},
			],
			"@typescript-eslint/no-non-null-assertion": "off",
			"no-constant-condition": "off",
			"@typescript-eslint/no-explicit-any": "off",

			// Stylistic rules (consolidated from core ESLint v8 & @stylistic/ts/*)
			"@stylistic/indent": ["error", "tab", { SwitchCase: 1 }],
			"@stylistic/no-trailing-spaces": "error",
			"@stylistic/semi": ["error", "never"],
			"@stylistic/space-before-blocks": "error",
			"@stylistic/space-in-parens": "error",
			"@stylistic/spaced-comment": "error",
			"@stylistic/quotes": ["error", "double"],
			"@stylistic/key-spacing": "error",
			"@stylistic/list-style": [
				"error",
				{
					overrides: {
						"{}": {
							singleLine: { spacing: "always" },
						},
					},
				},
			],
			"@stylistic/space-infix-ops": "error",
			"@stylistic/no-multiple-empty-lines": ["error", { max: 1 }],
			"@stylistic/eol-last": "error",
			"@stylistic/comma-spacing": "error",
			"@stylistic/keyword-spacing": "error",
			"@stylistic/no-multi-spaces": "error",
			"@stylistic/type-annotation-spacing": "error",
			"@stylistic/member-delimiter-style": [
				"error",
				{
					multiline: {
						delimiter: "none",
					},
					singleline: {
						delimiter: "comma",
						requireLast: false,
					},
				},
			],
		},
	},
])

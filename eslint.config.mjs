import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname,
});

const eslintConfig = [
	...compat.extends("next/core-web-vitals", "next/typescript"),
	{
		rules: {
			"quotes": ["error", "double"],
			"indent": ["error", "tab"],
			"func-style": ["error", "declaration", { allowArrowFunctions: false }],
			"brace-style": ["error", "allman", { allowSingleLine: true }],
		}
	}
];

export default eslintConfig;
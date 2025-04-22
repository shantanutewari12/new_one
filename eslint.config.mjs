import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import importPlugin from "eslint-plugin-import";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = [
    ...compat.extends("next/core-web-vitals", "next/typescript", "prettier"),
    {
        plugins: {
            import: importPlugin,
        },
        rules: {
            "prefer-const": "error",
            "no-duplicate-imports": "error",
            "no-unused-expressions": "warn",
            "no-unused-private-class-members": "warn",
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",

            // Import rules
            "import/no-duplicates": "error",
            "import/no-unresolved": "error",
            "import/no-cycle": "error",
        },
        settings: {
            "import/resolver": {
                typescript: {
                    project: "./tsconfig.json",
                },
            },
        },
    },
    {
        ignores: ["node_modules/**", ".next/**", "dist/**", "*.md", "*.json", "!.eslint.config.mjs"],
    },
];

export default eslintConfig;

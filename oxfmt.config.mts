import { defineConfig } from 'oxfmt';

export default defineConfig({
    arrowParens: 'always',
    printWidth: 120,
    semi: true,
    singleQuote: true,
    tabWidth: 4,
    trailingComma: 'es5',
    useTabs: false,
    sortPackageJson: {
        sortScripts: true,
    },
    ignorePatterns: ['/colors.json', '/animations', '/icons', '/lottie', '/styles'],
});

/**
 * @type {import('lint-staged').Configuration}
 */
const config = {
    '*': 'oxfmt --no-error-on-unmatched-pattern',
    './icons/**/*.svg': 'lint-svg --max-warnings 0',
    './lottie/**/*': 'lint-filename',
    './lottie/**/*.json': 'minify-json',
    './token-converter/src/**/*.{ts,tsx}': 'pnpm --filter token-converter exec eslint',
};

export default config;

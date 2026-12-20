/** @type {import('stylelint').Config} */
export default {
  overrides: [
    {
      files: ['**/*.svelte'],
      customSyntax: 'postcss-html'
    }
  ],
  rules: {
    // No negative margins: a negative number, decimal or var() after a space, "(" or ",".
    'declaration-property-value-disallowed-list': {
      '/^margin/': ['/(^|[\\s(,])-(\\d|\\.|var)/']
    }
  }
};

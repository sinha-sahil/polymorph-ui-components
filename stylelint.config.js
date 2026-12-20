/** @type {import('stylelint').Config} */
export default {
  overrides: [
    {
      files: ['**/*.svelte'],
      customSyntax: 'postcss-html'
    }
  ],
  rules: {
    'declaration-property-value-disallowed-list': {
      '/^margin/': ['/(^|[\\s(,])-(\\d|\\.|var)/']
    }
  }
};

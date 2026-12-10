export default [{
  files: ['hello.js', 'scripts/*.cjs'],
  languageOptions: { globals: { console: 'readonly', require: 'readonly', module: 'readonly', process: 'readonly', Buffer: 'readonly' } },
  rules: { 'no-undef': 'error', 'no-unused-vars': 'error' }
}];

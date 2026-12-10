// FileSystem is a built-in helper that needs no browser; the scenarios only assert in plain JS.
exports.config = {
  tests: './tests/*_test.js',
  output: './output',
  helpers: { FileSystem: {} },
  mocha: { reporterOptions: { mochaFile: 'test-results/codeceptjs-result.xml' } },
  name: 'codeceptjs-tests',
};

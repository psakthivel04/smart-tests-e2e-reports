const { defineConfig } = require('@playwright/test');

// No browser needed: the tests below only use the test runner, so reports are produced without
// downloading browsers. Both the JUnit XML and JSON reporters are written, since the ingest path
// has a parser for each (XML wins when both are present).
module.exports = defineConfig({
  testDir: './tests',
  reporter: [
    ['junit', { outputFile: 'test-results/playwright.xml' }],
    ['json', { outputFile: 'test-results/playwright.json' }],
  ],
});

const { defineConfig } = require('cypress');

// No app under test: the specs only use mocha/chai assertions, so no baseUrl or server is needed.
module.exports = defineConfig({
  video: false,
  e2e: { supportFile: false, specPattern: 'cypress/e2e/**/*.cy.js' },
});

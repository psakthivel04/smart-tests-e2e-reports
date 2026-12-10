const assert = require('assert');

Feature('Math');

Scenario('adds', () => {
  assert.strictEqual(1 + 2, 3);
});

Scenario('fails on purpose', () => {
  assert.strictEqual(1 + 2, 4);
});

Scenario.skip('is skipped', () => {});

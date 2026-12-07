const { test, expect } = require('@playwright/test');

test.describe('math', () => {
  test('adds', () => expect(1 + 2).toBe(3));
  test('fails on purpose', () => expect(1 + 2).toBe(4));
  test.skip('is skipped', () => {});
});

import { describe, expect, it } from 'vitest';

describe('sum', () => {
  it('adds', () => expect(1 + 2).toBe(3));
  it('fails on purpose', () => expect(1 + 2).toBe(4));
  it.skip('is skipped', () => {});
});



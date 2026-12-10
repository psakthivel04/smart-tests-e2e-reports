describe('math', () => {
  it('adds', () => {
    expect(1 + 2).to.equal(3);
  });

  it('fails on purpose', () => {
    expect(1 + 2).to.equal(4);
  });

  it.skip('is skipped', () => {});
});

RSpec.describe 'Calc' do
  it 'adds' do
    expect(1 + 2).to eq(3)
  end

  it 'fails on purpose' do
    expect(1 + 2).to eq(4)
  end

  it 'is skipped' do
    skip 'skipped on purpose'
  end

  context 'nested' do
    it 'works in a nested group' do
      expect('a'.upcase).to eq('A')
    end
  end
end

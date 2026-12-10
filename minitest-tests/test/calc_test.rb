require 'minitest/autorun'
require 'minitest/ci'

class CalcTest < Minitest::Test
  def test_adds
    assert_equal 3, 1 + 2
  end

  def test_fails_on_purpose
    assert_equal 4, 1 + 2
  end

  def test_is_skipped
    skip 'skipped on purpose'
  end
end

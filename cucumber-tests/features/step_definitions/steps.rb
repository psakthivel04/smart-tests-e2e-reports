Given('I add {int} and {int}') do |a, b|
  @result = a + b
end

Then('the result is {int}') do |expected|
  raise "expected #{expected}, got #{@result}" unless @result == expected
end

Given('a step that is still pending') do
  pending
end

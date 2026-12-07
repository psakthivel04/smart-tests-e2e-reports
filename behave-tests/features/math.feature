Feature: Math
  Scenario: Addition works
    Given I have 1 and 2
    Then the sum is 3

  Scenario: Addition fails on purpose
    Given I have 1 and 2
    Then the sum is 4

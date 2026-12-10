Feature: Math

  Scenario: Addition works
    Given I add 1 and 2
    Then the result is 3

  Scenario: Addition fails on purpose
    Given I add 1 and 2
    Then the result is 4

  Scenario: Pending on purpose
    Given a step that is still pending

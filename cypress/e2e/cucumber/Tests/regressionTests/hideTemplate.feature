Feature: Hide Template from List

  Scenario: User hides a template from the list
    Given The user is logged in to Trello
    When The user opens the board "QA Board"
    And The user hides the template "Template test" from the list
    Then The template "Template test" should no longer be visible in the list
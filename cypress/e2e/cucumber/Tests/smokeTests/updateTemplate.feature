Feature: Update Template Card
Scenario: Verify user can update a template card name
    Given The user login to Trello website
    When The user opens the board "QA board"
    And The user update a "old Card Template" template with name "Updated Card Template"
    Then The new template "Updated Card Template" should appear in the to do list
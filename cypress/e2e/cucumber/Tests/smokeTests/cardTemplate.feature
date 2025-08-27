Feature: Create New Template Card
  As a user
  I want to create a new card template
  So that I can reuse it later

  @smoke
  Scenario: Verify user can create a new template card
    Given The user login to Trello website
    When The user opens the board "QA board"
    And The user creates a new template with name "Card Template"
    Then The new template "Card Template" should appear in the to do list

Feature: Move Template to Another List

  Scenario: User can move a template to another list
    Given The user login to Trello website
    When The user opens the board "QA board"
    And The user moves the template "move Card Template" to list "Done"
    Then The template "move Card Template" should appear in the list "Done"

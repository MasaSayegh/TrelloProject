Feature: Delete an existing card in Trello

  Scenario: User deletes a card successfully
    Given The user login to trello website
    When  Opens the board "QA board"
    And Deletes the card named "Card To Delete"
    Then The card "Card To Delete" should no longer be visible

/// <reference types="cypress" />
import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import DeleteCardActions from "../../../../../pageObjects/deleteCard/Actions.cy";
import DeleteCardAssertions from "../../../../../pageObjects/deleteCard/Assertions.cy";

const deleteCardAction = new DeleteCardActions();
const deleteCardAssertion = new DeleteCardAssertions();

Given("The user login to trello website", () => {
   cy.loginToTrello()
});

When("Opens the board {string}", (boardName) => {
    deleteCardAction.searchAndOpenBoard(boardName);
});

When("Deletes the card named {string}", (cardName) => {
    deleteCardAction.deleteCard(cardName);
});

Then("The card {string} should no longer be visible", (cardName) => {
    deleteCardAssertion.verifyCardIsDeleted(cardName);
});

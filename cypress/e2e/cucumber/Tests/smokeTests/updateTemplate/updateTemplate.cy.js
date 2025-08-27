/// <reference types="cypress" />
import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

import UpdateTempletsActions from "../../../../../pageObjects/updateTemplate/Actions.cy";
import UpdateTempletsAssertion from "../../../../../pageObjects/updateTemplate/Assertions.cy";

const updateTempletsActions = new UpdateTempletsActions();
const updateTempletsAssertion = new UpdateTempletsAssertion();

Given("The user login to Trello website", () => {
   cy.loginToTrello()
});
When("The user opens the board {string}", (boardName) => {
   //createTemplateAction.searchAndOpenBoard(boardName);
 updateTempletsActions.searchAndOpenBoard(boardName);
});
//The user update a {string} template with name {string}
When("The user update a {string} template with name {string}", (templateName,newName) => {
  // createTemplateAction.createNewTemplate(templateName);
    updateTempletsActions.updateTemplets(templateName, newName);
});
//The new template {string} should appear in the to do list
Then("The new template {string} should appear in the to do list", (newName) => {
  // createTemplateAssertion.verifyTemplateIsVisible(templateName);
   updateTempletsAssertion.verifyTemplateIsVisible(newName);
});

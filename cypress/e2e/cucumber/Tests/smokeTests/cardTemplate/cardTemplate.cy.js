/// <reference types="cypress" />
import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import CreateTemplateActions from "../../../../../pageObjects/cardTemplate/Actions.cy";
import CreateTemplateAssertions from "../../../../../pageObjects/cardTemplate/Assertions.cy";

const createTemplateAction = new CreateTemplateActions();
const createTemplateAssertion = new CreateTemplateAssertions();

Given("The user login to Trello website", () => {
   cy.loginToTrello();
});

When("The user opens the board {string}", (boardName) => {
   createTemplateAction.searchAndOpenBoard(boardName);
});

When("The user creates a new template with name {string}", (templateName) => {
   createTemplateAction.createNewTemplate(templateName);
});

Then("The new template {string} should appear in the to do list", (templateName) => {
   createTemplateAssertion.verifyTemplateIsVisible(templateName);
});

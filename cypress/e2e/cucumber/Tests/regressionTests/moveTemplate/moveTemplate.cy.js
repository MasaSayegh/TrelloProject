/// <reference types="cypress" />
import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import MoveTemplateActions from "../../../../../pageObjects/moveTemplate/Actions.cy";
import MoveTemplateAssertions from "../../../../../pageObjects/moveTemplate/Assertions.cy";

const moveTemplateActions = new MoveTemplateActions();
const moveTemplateAssertions = new MoveTemplateAssertions();

Given("The user login to Trello website", () => {
  cy.loginToTrello();
});

Given("The user opens the board {string}", (boardName) => {
  cy.contains(boardName).click();
});

When("The user moves the template {string} to list {string}", (templateName, targetListName) => {
  moveTemplateActions.moveTemplateToList(templateName, targetListName);
});

Then("The template {string} should appear in the list {string}", (templateName, targetListName) => {
  moveTemplateAssertions.verifyTemplateInList(templateName, targetListName);
});

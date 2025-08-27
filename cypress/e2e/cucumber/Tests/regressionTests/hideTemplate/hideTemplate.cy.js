/// <reference types="cypress" />
import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import HideTemplateActions from "../../../../../pageObjects/hideTemplate/Actions.cy";
import HideTemplateAssertions from "../../../../../pageObjects/hideTemplate/Assertions.cy";

const hideTemplateAction = new HideTemplateActions();
const hideTemplateAssertion = new HideTemplateAssertions();

Given("The user is logged in to Trello", () => {
    cy.loginToTrello();
});

When("The user opens the board {string}", (boardName) => {
    hideTemplateAction.searchAndOpenBoard(boardName);
});

When("The user hides the template {string} from the list", (templateName) => {
    hideTemplateAction.hideTemplateFromList(templateName);
});

Then("The template {string} should no longer be visible in the list", (templateName) => {
    hideTemplateAssertion.verifyTemplateIsHidden(templateName);
});

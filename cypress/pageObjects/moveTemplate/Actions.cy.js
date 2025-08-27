class MoveTemplateActions {
  moveTemplateToList(templateName, targetListName) {
    // Open template card options
     cy.findByTestId("list-card").contains(templateName).click();
     cy.findByTestId("card-back-actions-button").click();
     cy.findByTestId("MoveIcon").click();
     cy.findByTestId("move-card-popover-select-list-destination-select--indicators-container")
     .click().type(`${targetListName}{enter}`);

     cy.findByTestId("move-card-popover-move-button").click();
     cy.findByTestId("CloseIcon").click();
     /*
    cy.contains('[data-testid="template-card"]', templateName)
      .find('[data-testid="card-more-button"]')
      .click();

    // Select Move option
    cy.contains("Move").click();

    // Choose target list
    cy.get('[data-testid="move-card-list-dropdown"]').select(targetListName);

    // Confirm move
    cy.get('[data-testid="move-card-submit-button"]').click();*/
  }
}

export default MoveTemplateActions;

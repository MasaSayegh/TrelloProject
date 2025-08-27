class MoveTemplateAssertions {
  verifyTemplateInList(templateName, targetListName) {
    cy.findByTestId("list-name").contains(targetListName).findByTestId("list-cards").contains(templateName).should('be.visible');
   /* cy.contains('[data-testid="list"]', targetListName)
      .within(() => {
        cy.contains('[data-testid="template-card"]', templateName)
          .should('be.visible');
      });*/
  }
}

export default MoveTemplateAssertions;

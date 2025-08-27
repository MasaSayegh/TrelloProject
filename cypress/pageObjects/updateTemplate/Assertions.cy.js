class UpdateTempletsAssertion {
  
  verifyTemplateIsVisible(newName) {
    cy.findByTestId("list-card").contains(newName) .should('be.visible');
   /* cy.contains('[data-testid="template-card"]', newName, { timeout: 10000 })
      .should('be.visible');*/
  }

}

export default UpdateTempletsAssertion;

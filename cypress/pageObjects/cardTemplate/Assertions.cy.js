class CreateTemplateAssertions {

  verifyTemplateIsVisible(templateName) {
    cy.findByTestId("list-card").contains(templateName).should("be.visible");
  //  cy.get('[data-testid="template-list"]').contains(templateName).should("be.visible");
  }
}

export default CreateTemplateAssertions;

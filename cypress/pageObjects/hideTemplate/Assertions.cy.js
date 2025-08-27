class HideTemplateAssertions {

    // Verify the template is hidden (archived)
    verifyTemplateIsHidden(templateName) {
        cy.findByTestId("list-card")
          .contains(templateName)
          .should("not.exist");
        return this;
    }
}

export default HideTemplateAssertions;

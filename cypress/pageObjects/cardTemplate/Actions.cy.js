class CreateTemplateActions {

  /*searchAndOpenBoard(boardName) {
    cy.findByTestId("")
    cy.get('[data-testid="search-boards-input"]').type(boardName);
    cy.contains(boardName).click();
  }*/
searchAndOpenBoard(boardName) {
  
cy.get('#content > div > div > div > main > div > div:nth-child(2) > div:nth-child(1) > div.JeWt7esCgw4_73 > div:nth-child(2) > a > div > div.pIQ5_g4p0XJopD > span', { timeout: 10000 })
  .should('be.visible')
  .click();
    // cy.wait(10000);      
        return this;
    }

  createNewTemplate(templateName) {
    cy.findByTestId("TemplateCardIcon")
    cy.findByTestId("TemplateCardIcon").first().click();
    //cy.get('[data-testid="create-template-button"]').click();
    //cy.findByTestId("create-template-button-from-card-composer").click();
    cy.findByTestId("create-template-button-from-card-composer").click();
    cy.findByTestId("create-template-card-composer").type(templateName);
    //cy.findByTestId("list-name-textarea").clear().type(templateName);
   // cy.get('input[name="templateName"]').type(templateName);
    cy.findByTestId("new-template-card-submit-button").click();
   // cy.get('[data-testid="save-template-button"]').click();
   cy.findByTestId("CloseIcon").click();
   cy.wait(1000);

  }
}

export default CreateTemplateActions;

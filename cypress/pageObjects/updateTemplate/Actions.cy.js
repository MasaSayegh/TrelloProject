class UpdateTempletsActions{

searchAndOpenBoard(boardName) {
  
cy.get('#content > div > div > div > main > div > div:nth-child(2) > div:nth-child(1) > div.JeWt7esCgw4_73 > div:nth-child(2) > a > div > div.pIQ5_g4p0XJopD > span', { timeout: 10000 })
  .should('be.visible')
  .click();
    // cy.wait(10000);      
        return this;
    }

 updateTemplets(oldName, newName) {
    // Find the template by its old name
    cy.findByTestId("list-card").contains(oldName).click();
   cy.findByTestId("card-back-title-input")
    .clear()
    .type(newName);

   /* cy.contains('[data-testid="template-card"]', oldName, { timeout: 10000 })
      .should('be.visible')
      .within(() => {
        // Click edit (adjust selector to match your UI)
        cy.findByTestId("edit-template-button").click();
      });*/

    // Clear the old name and type the new one
  /*  cy.findByTestId("template-name-input")
      .clear()
      .type(newName);
*/
cy.findByTestId("CloseIcon").click();

   // cy.findByTestId("save-template-button").click();
  }
}
export default  UpdateTempletsActions;
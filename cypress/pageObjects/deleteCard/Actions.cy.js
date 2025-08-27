class DeleteCardActions {

      searchAndOpenBoard(boardName) {
       
        cy.get('#content > div > div > div > main > div > div:nth-child(2) > div:nth-child(1) > div.JeWt7esCgw4_73 > div:nth-child(2) > a > div > div.pIQ5_g4p0XJopD > span', { timeout: 10000 })
  .should('be.visible')
  .click();
     cy.wait(10000);
         

        return this;
    }

   deleteCard(cardName) {
  // Find the card by its visible title and click it
  cy.findByTestId("list-card").contains(cardName).click();
 

  // Click on "More actions" or "Delete" option
  cy.findByTestId("card-back-actions-button").click();

  // Click delete option
  cy.findByTestId('card-back-archive-button').click({ force: true });

  // Confirm delete
  cy.findByTestId("card-back-delete-card-button").click({ force: true });

 cy.findByTestId("popover-confirm-button").click({ force: true });
   cy.screenshot("BoardScreenshots/QA_Board_FullPage", { capture: "fullPage" });
  return this;
}
}

export default DeleteCardActions;

class HideTemplateActions {

    // Search and open the board
    searchAndOpenBoard(boardName) {
     cy.get('#content > div > div > div > main > div > div:nth-child(2) > div:nth-child(1) > div.JeWt7esCgw4_73 > div:nth-child(2) > a > div > div.pIQ5_g4p0XJopD > span', { timeout: 10000 })
  .should('be.visible')
  .click();
     cy.wait(10000);

        return this;
    
    }

    // Search and open the template card
    openTemplateCard(templateName) {
        cy.findByTestId("list-card").contains(templateName).click();
        return this;
    }

    // Open card actions menu
    openCardActions() {
        cy.findByTestId("card-back-actions-button").click();
        return this;
    }

    // Click the "Archive/Hide" button
    hideTemplate() {
        cy.findByTestId("ArchiveIcon").click();
        return this;
    }

    // Close the card dialog
    closeCardDialog() {
        cy.findByTestId("CloseIcon").click();
        return this;
    }

    // Full workflow to hide a template
    hideTemplateFromList(templateName) {
        this.openTemplateCard(templateName)
            .openCardActions()
            .hideTemplate()
            .closeCardDialog();
        return this;
    }
}

export default HideTemplateActions;

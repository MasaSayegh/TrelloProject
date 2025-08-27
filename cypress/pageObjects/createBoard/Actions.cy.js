class createBoardActions {

    clickOnCreateButtonInNavBar(){
        cy.get("#header > div.jYmd_yADRUL0GA > div.au4sy_aQekI5pl > button > p").click();
        return this;
    }


    clickOnCreateBoardButton(){
      //  cy.findByTestId("header-create-board-button").click();
        cy.findByTestId("header-create-board-button").click();
        return this;
    }

  

    typeBoardNameInBoardTitleInputField(boardName){
        cy.findByTestId("create-board-title-input").type(boardName);
        return this;
    }

    clickOnCreateButton(){
        cy.findByTestId("create-board-submit-button").click();
        return this;
    }

}
export default createBoardActions;
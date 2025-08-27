class DeleteCardAssertions {

    verifyCardIsDeleted(cardName) {
        // Assert the card no longer exists
        cy.contains('span.list-card-title', cardName).should('not.exist');
    }
}

export default DeleteCardAssertions;

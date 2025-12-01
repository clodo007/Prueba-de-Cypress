// Ignora erros de terceiros do site demoqa
Cypress.on('uncaught:exception', () => false);

describe('Book Search Basic Tests', () => {

  beforeEach(() => {
    cy.visit('https://demoqa.com/books', { failOnStatusCode: false });

    cy.get('#searchBox', { timeout: 10000 }).should('be.visible');
  });

  // TC-001
  it('TC-001: Busca de livro por título', () => {
    cy.get('#searchBox')
      .clear()
      .type('Git Pocket Guide');

    cy.get('.rt-tbody .rt-tr')
      .should('contain.text', 'Git Pocket Guide');
  });

  // TC-002
  it('TC-002: Busca de livro por autor', () => {
    cy.get('#searchBox')
      .clear()
      .type('Richard E. Silverman');

    cy.get('.rt-tbody .rt-tr')
      .should('contain.text', 'Richard E. Silverman');
  });

  // TC-003
  it('TC-003: Busca de livro por publicador', () => {
    cy.get('#searchBox')
      .clear()
      .type("O'Reilly Media");

    cy.get('.rt-tbody .rt-tr')
      .should('contain.text', "O'Reilly"); 
  });
});

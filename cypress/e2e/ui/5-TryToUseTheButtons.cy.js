Cypress.on('uncaught:exception', () => false);

describe('Testes de Paginação - Next e Previous', () => {

  beforeEach(() => {
    cy.visit('https://demoqa.com/books', {
      timeout: 60000,
      pageLoadTimeout: 0
    });

    cy.get('select[aria-label="rows per page"]').select('5');
  });

  // TC-015
  it('TC-015 - Deve avançar para a próxima página ao clicar em Next', () => {

    cy.contains('button', 'Next')
      .should('not.be.disabled')
      .click();

    cy.get('input[aria-label="jump to page"]')
      .should('have.value', '2');
  });

  // TC-016
  it('TC-016 - Deve voltar para a página anterior ao clicar em Previous', () => {

    cy.contains('button', 'Next')
      .should('not.be.disabled')
      .click();

    cy.contains('button', 'Previous')
      .should('not.be.disabled')
      .click();

    cy.get('input[aria-label="jump to page"]')
      .should('have.value', '1');
  });

});

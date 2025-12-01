Cypress.on('uncaught:exception', () => false);

describe('Book Search - Ordenação Junior', () => {

  beforeEach(() => {
    cy.visit('https://demoqa.com/books', {
      timeout: 60000,
      pageLoadTimeout: 0
    });

    cy.get('.rt-tbody').should('be.visible');
  });

  // TC-004 - Ordenar por Title
  it('TC-004 - Ordenar livros pelo Title', () => {

    cy.contains('div.rt-resizable-header-content', 'Title').click();

    cy.get('.rt-tbody .rt-tr').then($rows => {
      let listaOriginal = [];
      $rows.each((index, row) => {
        const celula = Cypress.$(row).find('.rt-td').eq(1).text().trim();
        listaOriginal.push(celula);
      });

      let listaOrdenada = [...listaOriginal].sort();

      expect(listaOriginal).to.deep.equal(listaOrdenada);
    });
  });

  // TC-005 - Ordenar por Author
  it('TC-005 - Ordenar livros pelo Author', () => {

    cy.contains('div.rt-resizable-header-content', 'Author').click();

    cy.get('.rt-tbody .rt-tr').then($rows => {
      let listaOriginal = [];
      $rows.each((index, row) => {
        const celula = Cypress.$(row).find('.rt-td').eq(2).text().trim();
        listaOriginal.push(celula);
      });

      let listaOrdenada = [...listaOriginal].sort();

      expect(listaOriginal).to.deep.equal(listaOrdenada);
    });
  });

  // TC-006 - Ordenar por Publisher
  it('TC-006 - Ordenar livros pelo Publisher', () => {

    cy.contains('div.rt-resizable-header-content', 'Publisher').click();

    cy.get('.rt-tbody .rt-tr').then($rows => {
      let listaOriginal = [];
      $rows.each((index, row) => {
        const celula = Cypress.$(row).find('.rt-td').eq(3).text().trim();
        listaOriginal.push(celula);
      });

      let listaOrdenada = [...listaOriginal].sort();

      expect(listaOriginal).to.deep.equal(listaOrdenada);
    });
  });

});

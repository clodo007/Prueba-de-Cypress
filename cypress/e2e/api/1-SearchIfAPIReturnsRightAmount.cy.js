Cypress.on('uncaught:exception', () => false);

describe('BookStore - Search Functionality', () => {

  beforeEach(() => {
    cy.visit('https://demoqa.com/books', {
      timeout: 60000,
      pageLoadTimeout: 0
    });
    cy.get('#searchBox').should('be.visible');
  });


  // TC-017 - Verificar input de busca
  it('TC-017 - Input de busca deve existir', () => {
    cy.get('#searchBox').should('exist').and('have.attr', 'placeholder', 'Type to search');
  });

  

  // TC-018 - Validar API /Books
  it('TC-018 - API deve retornar 8 libros con title e author', () => {
    cy.request('https://demoqa.com/BookStore/v1/Books').then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.books.length).to.eq(8);

      res.body.books.forEach((book) => {
        expect(book).to.have.property('title');
        expect(book).to.have.property('author');
      });
    });
  });

});

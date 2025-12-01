Cypress.on('uncaught:exception', () => false);

describe('Validação dos limites do campo de página (TC-008 até TC-014)', () => {

  beforeEach(() => {
    cy.visit('https://demoqa.com/books', {
      timeout: 60000,
      pageLoadTimeout: 0
    });
  });

  function testarPagina(rows, valorDigitado, valorEsperado = '1') {
    // Se rows !== null, mudar o select
    if (rows) {
      cy.get('select[aria-label="rows per page"]').select(rows);
    }

    const input = cy.get('input[aria-label="jump to page"]');

    input.clear().type(valorDigitado);
    input.should('have.value', valorEsperado);
  }

  // TC-008
  it('TC-008 - Não permitir digitar número maior que 1 no valor padrão', () => {
    testarPagina(null, '5', '1');
  });

  // TC-009
  it('TC-009 - Não permitir número maior que 2 quando "5 Rows" está selecionado', () => {
    testarPagina('5', '3', '1');
  });

  // TC-010
  it('TC-010 - Não permitir número maior que 1 quando "10 Rows" está selecionado', () => {
    testarPagina('10', '4', '1');
  });

  // TC-011
  it('TC-011 - Não permitir número maior que 1 quando "20 Rows" está selecionado', () => {
    testarPagina('20', '5', '1');
  });

  // TC-012
  it('TC-012 - Não permitir número maior que 1 quando "25 Rows" está selecionado', () => {
    testarPagina('25', '7', '1');
  });

  // TC-013
  it('TC-013 - Não permitir número maior que 1 quando "50 Rows" está selecionado', () => {
    testarPagina('50', '99', '1');
  });

  // TC-014
  it('TC-014 - Não permitir número maior que 2 quando "100 Rows" está selecionado', () => {
    testarPagina('100', '9', '1');
  });

});

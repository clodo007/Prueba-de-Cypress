Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

describe('Login and Profile Validation', () => {
  const username = 'testtest';
  const password = 'Test123!c';

  it('TC-007: fazer login no botão Login', () => {
    cy.visit('https://demoqa.com/login');
    cy.get('#userName').type(username);
    cy.get('#password').type(password);
    cy.get('#login').click();

   

    cy.get('#userName').should('contain.text', username);
    cy.get('#password').should('contain.text',password)
  });
});

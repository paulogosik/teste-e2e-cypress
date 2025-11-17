// cypress/support/commands.js

// Comando personalizado para fazer login
Cypress.Commands.add('doLogin', (email, password) => {
  cy.get('[data-cy="email-input"]').clear().type(email)
  cy.get('[data-cy="password-input"]').clear().type(password)
  cy.get('[data-cy="submit-button"]').click()
})
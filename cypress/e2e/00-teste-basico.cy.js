// Teste Básico - Verificação Rápida
describe('Teste Básico', () => {
  it('Deve carregar a página de login', () => {
    cy.visit('/login')
    cy.contains('Bem-vindo')
    cy.get('[data-cy="email-input"]').should('be.visible')
    cy.get('[data-cy="password-input"]').should('be.visible')
    cy.get('[data-cy="submit-button"]').should('be.visible')
  })
})
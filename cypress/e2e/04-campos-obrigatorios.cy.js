// Teste 4: Campos Obrigatórios
describe('4. Campos Obrigatórios', () => {
  it('Deve validar que email e senha são obrigatórios', () => {
    cy.visit('/login')
    
    // Verificar se campos têm marcação de obrigatório
    cy.get('label[for="email"]').should('contain.text', '*')
    cy.get('label[for="password"]').should('contain.text', '*')
    
    // Verificar placeholders
    cy.get('[data-cy="email-input"]').should('have.attr', 'placeholder')
    cy.get('[data-cy="password-input"]').should('have.attr', 'placeholder')
    
    // Verificar tipos dos campos
    cy.get('[data-cy="email-input"]').should('have.attr', 'type', 'email')
    cy.get('[data-cy="password-input"]').should('have.attr', 'type', 'password')
  })
})
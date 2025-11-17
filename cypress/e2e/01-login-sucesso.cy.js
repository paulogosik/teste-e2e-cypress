// Teste 1: Login com Sucesso
describe('1. Login com Sucesso', () => {
  it('Deve fazer login válido e redirecionar para /home', () => {
    cy.visit('/login')
    
    // Preencher campos
    cy.get('[data-cy="email-input"]').type('admin@teste.com')
    cy.get('[data-cy="password-input"]').type('admin123')
    
    // Clicar em Entrar
    cy.get('[data-cy="submit-button"]').click()
    
    // Verificar redirecionamento
    cy.url().should('include', '/home')
    
    // Verificar mensagem de sucesso
    cy.contains('Login efetuado com sucesso!')
  })
})
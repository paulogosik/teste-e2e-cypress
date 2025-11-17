// Teste 2: Login com Erro
describe('2. Login com Erro', () => {
  it('Deve mostrar erro e permanecer na tela de login', () => {
    cy.visit('/login')
    
    // Preencher credenciais inválidas
    cy.get('[data-cy="email-input"]').type('invalido@teste.com')
    cy.get('[data-cy="password-input"]').type('senhaerrada')
    
    // Clicar em Entrar
    cy.get('[data-cy="submit-button"]').click()
    
    // Verificar mensagem de erro
    cy.contains('Credenciais inválidas')
    
    // Verificar que permanece na página de login
    cy.url().should('include', '/login')
  })
})
// Teste 3: Botão Desabilitado
describe('3. Botão Desabilitado', () => {
  beforeEach(() => {
    cy.visit('/login')
  })

  it('Deve estar desabilitado quando campos estão vazios', () => {
    cy.get('[data-cy="submit-button"]').should('be.disabled')
  })

  it('Deve estar desabilitado com apenas email preenchido', () => {
    cy.get('[data-cy="email-input"]').type('teste@teste.com')
    cy.get('[data-cy="submit-button"]').should('be.disabled')
  })

  it('Deve estar desabilitado com apenas senha preenchida', () => {
    cy.get('[data-cy="password-input"]').type('123456')
    cy.get('[data-cy="submit-button"]').should('be.disabled')
  })

  it('Deve estar habilitado quando ambos campos estão preenchidos', () => {
    cy.get('[data-cy="email-input"]').type('teste@teste.com')
    cy.get('[data-cy="password-input"]').type('123456')
    cy.get('[data-cy="submit-button"]').should('not.be.disabled')
  })
})
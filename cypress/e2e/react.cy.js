describe('Northwind React', () => {
  it('avaa etusivun', () => {
    cy.visit('http://localhost:5173/')
    cy.get('h1').should('be.visible')
  })

  it('tyhjentää kirjautumislomakkeen', () => {
    cy.visit('http://localhost:5173/')

    cy.get('input[placeholder="Username"]').type('testi')
    cy.get('input[placeholder="Password"]').type('salasana')

    cy.get('input[value="Empty"]').click()

    cy.get('input[placeholder="Username"]').should('have.value', '')
    cy.get('input[placeholder="Password"]').should('have.value', '')
  })
})
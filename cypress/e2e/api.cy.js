describe('Northwind REST API', () => {
  it('palauttaa tervehdyksen', () => {
    cy.request('https://localhost:7138/api/Hello').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.eq('Hello, World!')
    })
  })
  it('palauttaa tuotteet listana', () => {
  cy.request('https://localhost:7138/api/Product').then((response) => {
    expect(response.status).to.eq(200)
    expect(response.body).to.be.an('array')
        })
    })
})
describe('Google test', () => {
  it('Sayfa yükleniyor mu?', () => {
    cy.visit('https://google.com')
    cy.title().should('include', 'Google')
  })
})

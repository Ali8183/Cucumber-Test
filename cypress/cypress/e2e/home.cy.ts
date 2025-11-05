describe('Home Page', () => {
  it('should display the home page', () => {
    cy.visit('/')
    cy.wait(1000) // Sayfa yüklenmesi için bekleme
    cy.contains('Hoş geldiniz').should('be.visible')
    cy.wait(1000) // Video için görsel bekleme
  })

  it('should display welcome message and description', () => {
    cy.visit('/')
    cy.wait(1000)
    
    cy.contains('Hoş geldiniz').should('be.visible')
    cy.wait(800)
    cy.contains('Rails backend').should('be.visible')
    cy.wait(1000)
  })

  it('should display server information', () => {
    cy.visit('/')
    cy.wait(1000)
    
    // Server bilgilerini kontrol et
    cy.contains('Rails dev sunucusu').should('be.visible')
    cy.wait(800)
    cy.contains('Frontend dev sunucusu').should('be.visible')
    cy.wait(800)
    cy.contains('API çağrıları').should('be.visible')
    cy.wait(1000)
  })

  it('should have correct page title structure', () => {
    cy.visit('/')
    cy.wait(1000)
    
    // Header'ı kontrol et
    cy.get('header').should('be.visible')
    cy.wait(500)
    cy.contains('Rails Frontend').should('be.visible')
    cy.wait(1000)
  })
})



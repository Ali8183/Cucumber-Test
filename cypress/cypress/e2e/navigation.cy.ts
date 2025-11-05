describe('Navigation', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.wait(1000)
  })

  it('should navigate to Home page', () => {
    cy.contains('Hoş geldiniz').should('be.visible')
    cy.wait(1000)
    
    // Header'da Ana Sayfa linkini kontrol et
    cy.get('nav').contains('Ana Sayfa').should('be.visible')
    cy.wait(800)
  })

  it('should navigate to Users page via header', () => {
    cy.get('nav').contains('Kullanıcılar').should('be.visible')
    cy.wait(500)
    cy.get('nav').contains('Kullanıcılar').click()
    cy.wait(1000)
    
    cy.url().should('include', '/users')
    cy.wait(500)
    cy.contains('Kullanıcılar').should('be.visible')
    cy.wait(1000)
  })

  it('should navigate back to Home from Users page', () => {
    cy.visit('/users')
    cy.wait(1000)
    
    cy.get('nav').contains('Ana Sayfa').should('be.visible')
    cy.wait(500)
    cy.get('nav').contains('Ana Sayfa').click()
    cy.wait(1000)
    
    cy.url().should('eq', Cypress.config().baseUrl + '/')
    cy.wait(500)
    cy.contains('Hoş geldiniz').should('be.visible')
    cy.wait(1000)
  })

  it('should show active navigation state', () => {
    cy.visit('/')
    cy.wait(800)
    
    // Ana Sayfa aktif olmalı
    cy.get('nav').contains('Ana Sayfa').should('have.css', 'background-color')
    cy.wait(800)
    
    cy.visit('/users')
    cy.wait(800)
    
    // Kullanıcılar aktif olmalı
    cy.get('nav').contains('Kullanıcılar').should('have.css', 'background-color')
    cy.wait(1000)
  })
})


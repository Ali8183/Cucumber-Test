describe('Users Page', () => {
  beforeEach(() => {
    cy.visit('/users')
    cy.wait(1000) // Sayfa yüklenmesi için bekleme
  })

  it('should display the users page', () => {
    cy.contains('Kullanıcılar').should('be.visible')
    cy.wait(1000) // Video için görsel bekleme
  })

  it('should create a new user', () => {
    const testName = `Test User ${Date.now()}`
    const testEmail = `test${Date.now()}@example.com`

    cy.intercept('POST', '**/api/users', { statusCode: 201, body: { id: 1, name: testName, email: testEmail } }).as('createUser')
    cy.intercept('GET', '**/api/users', { statusCode: 200, body: [{ id: 1, name: testName, email: testEmail }] }).as('getUsers')

    cy.wait(800) // Form görünür olması için bekleme
    cy.get('input[placeholder="İsim"]').should('be.visible')
    cy.wait(500)
    cy.get('input[placeholder="İsim"]').type(testName, { delay: 150 })
    cy.wait(800) // Video için bekleme
    cy.get('input[placeholder="eposta@ornek.com"]').should('be.visible')
    cy.wait(500)
    cy.get('input[placeholder="eposta@ornek.com"]').type(testEmail, { delay: 150 })
    cy.wait(800) // Video için bekleme
    cy.get('button[type="submit"]').contains('Ekle').should('be.visible')
    cy.wait(500)
    cy.get('button[type="submit"]').contains('Ekle').click()
    cy.wait(800) // Butona tıklama sonrası bekleme

    cy.wait('@createUser')
    cy.wait(1000) // API yanıtı sonrası bekleme
    cy.contains(testName).should('exist')
    cy.wait(1000) // Sonuç görünür olması için bekleme
  })

  it('should display empty state when no users exist', () => {
    cy.intercept('GET', '**/api/users', { statusCode: 200, body: [] }).as('getEmptyUsers')

    cy.visit('/users')
    cy.wait(1000)

    cy.wait('@getEmptyUsers')
    cy.wait(1000)
    
    cy.contains('Kayıt bulunamadı.').should('be.visible')
    cy.wait(1000)
  })

  it('should display users list when users exist', () => {
    const mockUsers = [
      { id: 1, name: 'Ahmet Yılmaz', email: 'ahmet@example.com', created_at: new Date().toISOString() },
      { id: 2, name: 'Ayşe Demir', email: 'ayse@example.com', created_at: new Date().toISOString() }
    ]

    cy.intercept('GET', '**/api/users', { statusCode: 200, body: mockUsers }).as('getUsers')

    cy.visit('/users')
    cy.wait(1000)

    cy.wait('@getUsers')
    cy.wait(1000)
    
    // Tablo başlıklarını kontrol et
    cy.contains('ID').should('be.visible')
    cy.wait(500)
    cy.contains('İsim').should('be.visible')
    cy.wait(500)
    cy.contains('E-posta').should('be.visible')
    cy.wait(800)
    
    // Kullanıcıları kontrol et
    cy.contains('Ahmet Yılmaz').should('be.visible')
    cy.wait(800)
    cy.contains('Ayşe Demir').should('be.visible')
    cy.wait(1000)
  })

  it('should show delete button for each user', () => {
    const mockUsers = [
      { id: 1, name: 'Test User', email: 'test@example.com', created_at: new Date().toISOString() }
    ]

    cy.intercept('GET', '**/api/users', { statusCode: 200, body: mockUsers }).as('getUsers')

    cy.visit('/users')
    cy.wait(1000)

    cy.wait('@getUsers')
    cy.wait(1000)
    
    // Sil butonunu kontrol et
    cy.contains('button', 'Sil').should('be.visible')
    cy.wait(1000)
  })

  it('should delete a user when confirmed', () => {
    const mockUser = { id: 1, name: 'Silinecek User', email: 'sil@example.com', created_at: new Date().toISOString() }
    const mockUsers = [mockUser]

    cy.intercept('GET', '**/api/users', { statusCode: 200, body: mockUsers }).as('getUsers')
    cy.intercept('DELETE', '**/api/users/1', { statusCode: 200 }).as('deleteUser')
    cy.intercept('GET', '**/api/users', { statusCode: 200, body: [] }).as('getUsersAfterDelete')

    cy.visit('/users')
    cy.wait(1000)

    cy.wait('@getUsers')
    cy.wait(1000)

    // Sil butonuna tıkla ve confirm dialog'u kabul et
    cy.window().then((win) => {
      cy.stub(win, 'confirm').returns(true)
      cy.contains('button', 'Sil').should('be.visible')
      cy.wait(500)
      cy.contains('button', 'Sil').click()
      cy.wait(1000)
    })

    cy.wait('@deleteUser')
    cy.wait(1000)
    cy.wait('@getUsersAfterDelete')
    cy.wait(1000)
    
    // Kullanıcı listeden kalkmış olmalı
    cy.contains('Silinecek User').should('not.exist')
    cy.wait(1000)
  })

  it('should not delete user when cancel is clicked', () => {
    const mockUser = { id: 1, name: 'Korunacak User', email: 'koru@example.com', created_at: new Date().toISOString() }
    const mockUsers = [mockUser]

    cy.intercept('GET', '**/api/users', { statusCode: 200, body: mockUsers }).as('getUsers')

    cy.visit('/users')
    cy.wait(1000)

    cy.wait('@getUsers')
    cy.wait(1000)

    // Sil butonuna tıkla ve confirm dialog'u iptal et
    cy.window().then((win) => {
      cy.stub(win, 'confirm').returns(false)
      cy.contains('button', 'Sil').should('be.visible')
      cy.wait(500)
      cy.contains('button', 'Sil').click()
      cy.wait(1000)
    })

    // Kullanıcı hala listede olmalı
    cy.contains('Korunacak User').should('be.visible')
    cy.wait(1000)
  })

  it('should show loading state initially', () => {
    cy.intercept('GET', '**/api/users', { delay: 1500, statusCode: 200, body: [] }).as('getUsers')

    cy.visit('/users')
    
    // Yükleniyor mesajını kontrol et
    cy.contains('Yükleniyor...').should('be.visible')
    cy.wait(1000)
    
    cy.wait('@getUsers')
    cy.wait(1000)
  })

  it('should clear form after successful user creation', () => {
    const testName = `Clear Test ${Date.now()}`
    const testEmail = `clear${Date.now()}@example.com`

    cy.intercept('POST', '**/api/users', { statusCode: 201, body: { id: 1, name: testName, email: testEmail } }).as('createUser')
    cy.intercept('GET', '**/api/users', { statusCode: 200, body: [{ id: 1, name: testName, email: testEmail }] }).as('getUsers')

    cy.visit('/users')
    cy.wait(1000)

    cy.get('input[placeholder="İsim"]').should('be.visible')
    cy.wait(500)
    cy.get('input[placeholder="İsim"]').type(testName, { delay: 150 })
    cy.wait(800)
    cy.get('input[placeholder="eposta@ornek.com"]').should('be.visible')
    cy.wait(500)
    cy.get('input[placeholder="eposta@ornek.com"]').type(testEmail, { delay: 150 })
    cy.wait(800)
    
    cy.get('button[type="submit"]').contains('Ekle').should('be.visible')
    cy.wait(500)
    cy.get('button[type="submit"]').contains('Ekle').click()
    cy.wait(1000)

    cy.wait('@createUser')
    cy.wait(1000)

    // Form alanlarının temizlenmiş olması gerekir
    cy.get('input[placeholder="İsim"]').should('have.value', '')
    cy.wait(500)
    cy.get('input[placeholder="eposta@ornek.com"]').should('have.value', '')
    cy.wait(1000)
  })
})



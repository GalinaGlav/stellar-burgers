
describe('Burger Constructor', () => {

  beforeEach(() => {
    cy.intercept('GET', '**/ingredients', { fixture: 'ingredients.json' }).as('getIngredients')
    cy.intercept('POST', '**/orders', { fixture: 'order.json' }).as('postOrder')
    cy.intercept('GET', '**/auth/user', { fixture: 'user.json' }).as('getUser')
    cy.intercept('GET', '**/orders', { body: {} }).as('getOrders')
    window.localStorage.setItem('accessToken', 'sImlhdebgzrpfJbY')
    cy.setCookie('accessToken', 'sImlhdebgzrpfJbY')
    cy.visit('/');
    cy.wait('@getIngredients')


  });

  it('полный процесс оформления заказа', () => {
    cy.contains('li', "Краторная булка N-200i").find('button').click()
    cy.contains('li', "Соус традиционный галактический").find('button').click()
    cy.contains('li', "Говяжий метеорит (отбивная)").find('button').click()

    cy.contains('button', 'Оформить заказ').click()

    cy.wait('@postOrder');

    cy.get('[data-test="testModal"]').should('be.visible')
      .contains('h2', '87098').should('contain', '87098')
    cy.get('[data-test="overlay"]').click({ force: true })
    cy.get('[data-test="testModal"]').should('not.exist')
  })

  it('открытие и закрытие модального окна об ингридиенте', () => {
    cy.contains('li', "Краторная булка N-200i").click()
    cy.get('[data-test="testModal"]').should('be.visible')
      .contains('h3', 'Краторная булка N-200i').should('contain', 'Краторная булка N-200i')
    cy.get('[data-test="testModal"]').find('button').click()
    cy.get('[data-test="testModal"]').should('not.exist')
  });

  afterEach(() => {
    cy.contains('div', 'Выберите булки')
    cy.contains('div', 'Выберите начинку')
    cy.get('button').contains('Оформить заказ').should('be.disabled')

    window.localStorage.removeItem('accessToken')
    cy.clearCookie('accessToken')
  })
});
const SELECTORS = {
  BUN: "Краторная булка N-200i",
  SAUCE: "Соус традиционный галактический",
  MAIN: "Говяжий метеорит (отбивная)",
  MODAL: '[data-test="testModal"]',
  ORDER_NUMBER: '87098',
  ORDER_BUTTON: 'Оформить заказ',
  FIELD_BUN: '[data-cy="bun-testing"]',
  FIELD_MAIN: '[data-cy="main-testing"]'
}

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
    cy.contains('li', SELECTORS.BUN).find('button').click()
    cy.get(SELECTORS.FIELD_BUN).should('contain', SELECTORS.BUN)
    cy.contains('li', SELECTORS.SAUCE).find('button').click()
    cy.get(SELECTORS.FIELD_MAIN).should('contain', SELECTORS.SAUCE)
    cy.contains('li', SELECTORS.MAIN).find('button').click()
    cy.get(SELECTORS.FIELD_MAIN).should('contain', SELECTORS.MAIN)

    cy.contains('button', SELECTORS.ORDER_BUTTON).click()

    cy.wait('@postOrder');

    cy.get(SELECTORS.MODAL).should('be.visible')
      .contains('h2', SELECTORS.ORDER_NUMBER).should('contain', SELECTORS.ORDER_NUMBER)
    cy.get('[data-test="overlay"]').click({ force: true })
    cy.get(SELECTORS.MODAL).should('not.exist')
  })

  it('открытие и закрытие модального окна об ингридиенте', () => {
    cy.contains('li', SELECTORS.BUN).click()
    cy.get(SELECTORS.MODAL).should('be.visible').within(() => {
      cy.get('[data-cy="modal-name-ingredient"]').should('contain', SELECTORS.BUN)
      cy.get('[data-cy="calories-testing"]').should('contain', 420)
      cy.get('[data-cy="proteins-testing"]').should('contain', 80)
      cy.get('[data-cy="fat-testing"]').should('contain', 24)
      cy.get('[data-cy="carbohydrates-testing"]').should('contain', 53)
    })

    cy.get(SELECTORS.MODAL).find('button').click()
    cy.get(SELECTORS.MODAL).should('not.exist')
  });

  afterEach(() => {
    cy.get(SELECTORS.FIELD_BUN).should('contain', 'Выберите булки')
    cy.get(SELECTORS.FIELD_MAIN).should('contain', 'Выберите начинку')
    cy.get('button').contains(SELECTORS.ORDER_BUTTON).should('be.disabled')

    window.localStorage.removeItem('accessToken')
    cy.clearCookie('accessToken')
  })
});

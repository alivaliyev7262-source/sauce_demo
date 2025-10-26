// cypress/pages/SauceDemoInventoryPage.ts
export class SauceDemoInventoryPage {
  visit() {
    cy.visit("/inventory.html");
  }

  addProductToCart(productName: string) {
    cy.get(`[data-test="add-to-cart-${productName}"]`).click();
  }

  removeProductFromCart(productName: string) {
    cy.get(`[data-test="remove-${productName}"]`).click();
  }

  openCart() {
    cy.get('.shopping_cart_link').click();
  }

  getCartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  shouldBeOnInventoryPage() {
    cy.url().should("include", "/inventory.html");
    cy.contains("Products").should("be.visible");
  }
}

// cypress/e2e/shopping/cart.cy.ts
describe("SauceDemo Shopping Cart", () => {
  beforeEach(() => {
    // Login ol
    cy.visit("/");
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");
  });

  it("ürün sepete eklenebilir", () => {
    // İlk ürünü sepete ekle
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Sepet ikonunda sayı görünmeli
    cy.get('.shopping_cart_badge').should('contain', '1');
    
    // Sepete git
    cy.get('.shopping_cart_link').click();
    
    // Ürünün sepette olduğunu doğrula
    cy.url().should("include", "/cart.html");
    cy.contains("Sauce Labs Backpack").should("be.visible");
  });

  it("sepetten ürün çıkarılabilir", () => {
    // Ürün ekle
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    
    // Ürünü çıkar
    cy.get('[data-test="remove-sauce-labs-backpack"]').click();
    
    // Sepet boş olmalı
    cy.contains("Sauce Labs Backpack").should("not.exist");
  });
});

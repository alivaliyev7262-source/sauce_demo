// cypress/e2e/auth/saucedemo.cy.ts
describe("SauceDemo Login", () => {
  beforeEach(() => {
    // SauceDemo ana sayfayı ziyaret et
    cy.visit("/");
  });

  it("başarılı login", () => {
    // Standart test kullanıcısı ile giriş
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    // Inventory sayfasına yönlendirildiğini doğrula
    cy.url().should("include", "/inventory.html");
    cy.contains("Products").should("be.visible");
  });

  it("locked user ile login yapılamaz", () => {
    // Kilitli kullanıcı ile giriş
    cy.get('[data-test="username"]').type("locked_out_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    // Hata mesajı görünür olmalı
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "locked out");
  });

  it("yanlış şifre ile giriş yapılamaz", () => {
    // Yanlış şifre ile giriş
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("wrong_password");
    cy.get('[data-test="login-button"]').click();

    // Hata mesajı
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username and password do not match");
  });
});

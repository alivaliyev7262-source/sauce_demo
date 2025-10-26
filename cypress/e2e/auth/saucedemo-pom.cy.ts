// cypress/e2e/auth/saucedemo-pom.cy.ts
import { SauceDemoLoginPage } from "../../pages/SauceDemoLoginPage";
import { SauceDemoInventoryPage } from "../../pages/SauceDemoInventoryPage";

describe("SauceDemo - Page Object Model", () => {
  const loginPage = new SauceDemoLoginPage();
  const inventoryPage = new SauceDemoInventoryPage();

  it("başarılı login ve ürün ekleme", () => {
    cy.fixture("saucedemo-users").then((users) => {
      // Login
      loginPage.visit();
      loginPage.login(
        users.validUsers.standard.username,
        users.validUsers.standard.password
      );

      // Inventory sayfasında olduğunu doğrula
      inventoryPage.shouldBeOnInventoryPage();

      // Ürün ekle
      inventoryPage.addProductToCart("sauce-labs-backpack");
      inventoryPage.getCartBadge().should("contain", "1");
    });
  });

  it("kilitli kullanıcı ile login yapılamaz", () => {
    cy.fixture("saucedemo-users").then((users) => {
      loginPage.visit();
      loginPage.login(
        users.lockedUser.username,
        users.lockedUser.password
      );

      // Hata mesajı
      loginPage
        .getError()
        .should("be.visible")
        .and("contain", "locked out");
    });
  });
});

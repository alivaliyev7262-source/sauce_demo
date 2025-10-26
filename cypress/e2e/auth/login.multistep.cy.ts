// cypress/e2e/auth/login.multistep.cy.ts
// NOTE: This test is for a custom application with /api/test/seed endpoint
// Disabled for SauceDemo testing
import { LoginPage } from "../../pages/LoginPage";

describe.skip("Multi-step login", () => {
  const login = new LoginPage();

  beforeEach(() => {
    cy.seedDB(); // deterministik veri
    login.visit();
    // auth ve profil çağrılarını sabitle
    cy.intercept("POST", "/api/auth/login").as("loginApi");
    cy.intercept("GET", "/api/profile").as("profile");
  });

  it("başarılı login", () => {
    cy.fixture("users").then(({ valid }) => {
      login.typeEmail(valid.email);
      login.clickNext();
      login.typePassword(valid.password);
      login.submit();

      cy.wait("@loginApi").its("response.statusCode").should("eq", 200);
      cy.wait("@profile").its("response.statusCode").should("eq", 200);
      cy.url().should("include", "/dashboard");
      cy.get('[data-test="welcome"]').should("contain", "Hoş geldin");
    });
  });

  it("hatalı şifre", () => {
    cy.fixture("users").then(({ invalid }) => {
      login.typeEmail(invalid.email);
      login.clickNext();
      login.typePassword(invalid.password);
      login.submit();
      login.error().should("be.visible").and("contain", "Geçersiz");
    });
  });
});

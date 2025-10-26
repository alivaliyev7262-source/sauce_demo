// cypress/pages/SauceDemoLoginPage.ts
export class SauceDemoLoginPage {
  visit() {
    cy.visit("/");
  }

  typeUsername(username: string) {
    cy.get('[data-test="username"]').clear().type(username);
  }

  typePassword(password: string) {
    cy.get('[data-test="password"]').clear().type(password);
  }

  clickLogin() {
    cy.get('[data-test="login-button"]').click();
  }

  getError() {
    return cy.get('[data-test="error"]');
  }

  login(username: string, password: string) {
    this.typeUsername(username);
    this.typePassword(password);
    this.clickLogin();
  }
}

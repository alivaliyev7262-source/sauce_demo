// cypress/pages/LoginPage.ts
export class LoginPage {
  visit() { cy.visit("/login"); }
  typeEmail(v: string) { cy.get('[data-test="email"]').clear().type(v); }
  clickNext() { cy.get('[data-test="next"]').click(); }
  typePassword(v: string) { cy.get('[data-test="password"]').clear().type(v); }
  submit() { cy.get('[data-test="submit"]').click(); }
  error() { return cy.get('[data-test="error"]'); }
}

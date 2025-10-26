// cypress/pages/DashboardPage.ts
export class DashboardPage {
  visit() { cy.visit("/dashboard"); }
  welcome() { return cy.get('[data-test="welcome"]'); }
}

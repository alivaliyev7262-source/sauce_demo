// cypress/e2e/forms/validation.cy.ts
// NOTE: This test is for a custom application
// Disabled for SauceDemo testing
describe.skip("Form validation", () => {
  beforeEach(() => cy.visit("/form"));
  
  it("zorunlu alanlar ve anlık hatalar", () => {
    cy.get('[data-test="name"]').focus().blur();
    cy.get('[data-test="name-error"]').should("contain", "Zorunlu");

    cy.get('[data-test="email"]').type("not-an-email").blur();
    cy.get('[data-test="email-error"]').should("contain", "geçerli e-posta");

    cy.get('[data-test="age"]').type("12").blur();
    cy.get('[data-test="age-error"]').should("contain", "18+ gerekli");
  });
});

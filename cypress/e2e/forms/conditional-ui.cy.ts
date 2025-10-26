// cypress/e2e/forms/conditional-ui.cy.ts
// NOTE: This test is for a custom application
// Disabled for SauceDemo testing
describe.skip("Conditional UI", () => {
  beforeEach(() => cy.visit("/shipping"));

  it("ülke TR ise il/ilçe alanları açılsın", () => {
    cy.get('[data-test="country"]').select("TR");
    cy.get('[data-test="city"]').should("be.visible");
    cy.get('[data-test="district"]').should("be.visible");
  });

  it("ülke US ise state alanı görünsün", () => {
    cy.get('[data-test="country"]').select("US");
    cy.get('[data-test="state"]').should("be.visible");
    cy.get('[data-test="city"]').should("not.exist");
  });
});

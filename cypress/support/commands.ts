// cypress/support/commands.ts
declare global {
  namespace Cypress {
    interface Chainable {
      login(email?: string, password?: string): Chainable<void>;
      seedDB(): Chainable<void>;
    }
  }
}

Cypress.Commands.add("login", (email, password) => {
  const u = email ?? Cypress.env("ADMIN_USER");
  const p = password ?? Cypress.env("ADMIN_PASS");
  cy.session([u], () => {
    // API ile hızlı login, UI'ı atla (stabil ve hızlı)
    cy.request("POST", "/api/auth/login", { email: u, password: p })
      .its("status").should("eq", 200);
  });
});

Cypress.Commands.add("seedDB", () => {
  cy.request("POST", "/api/test/seed").its("status").should("eq", 200);
});

export {};

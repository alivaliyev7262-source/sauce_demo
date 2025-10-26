// cypress/support/e2e.ts
import "cypress-mochawesome-reporter/register";
import "@shelex/cypress-allure-plugin";
import "./commands";

// 3rd-party hatalar testleri patlatmasın
Cypress.on("uncaught:exception", () => false);

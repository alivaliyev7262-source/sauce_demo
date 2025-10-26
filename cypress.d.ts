/// <reference types="cypress" />
/// <reference types="@shelex/cypress-allure-plugin" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Login with email and password
     * @param email - Email address (optional, uses env var if not provided)
     * @param password - Password (optional, uses env var if not provided)
     */
    login(email?: string, password?: string): Chainable<void>;
    
    /**
     * Seed the database with test data
     */
    seedDB(): Chainable<void>;
  }
}

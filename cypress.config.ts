import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    specPattern: "cypress/e2e/**/*.cy.ts",
    supportFile: "cypress/support/e2e.ts",
    video: true,
    retries: {
      runMode: 2,   // CI'da flaky azaltma
      openMode: 0,
    },
    defaultCommandTimeout: 8000,
    requestTimeout: 10000,
    viewportWidth: 1366,
    viewportHeight: 768,
    experimentalStudio: false,
    setupNodeEvents(on, config) {
      // Mochawesome
      require("cypress-mochawesome-reporter/plugin")(on);
      // Allure
      require("@shelex/cypress-allure-plugin/writer")(on, config);
      return config;
    },
    env: {
      // env değişkenleri
      ADMIN_USER: "admin@example.com",
      ADMIN_PASS: "secret",
    },
  },
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "UI Test Report",
    embeddedScreenshots: true,
    inlineAssets: true
  }
});

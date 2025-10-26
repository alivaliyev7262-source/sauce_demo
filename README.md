# Cypress E2E Test Suite

Professional end-to-end testing setup with TypeScript, Page Object Model, CI/CD integration, and comprehensive reporting.

## 🎯 Testing SauceDemo

This project is configured to test [SauceDemo](https://www.saucedemo.com/) - a demo e-commerce site perfect for practicing E2E testing.

### SauceDemo Test Users

- `standard_user` / `secret_sauce` - Normal user
- `locked_out_user` / `secret_sauce` - Locked account (should fail)
- `problem_user` / `secret_sauce` - User with UI issues
- `performance_glitch_user` / `secret_sauce` - User with performance issues

### Available Tests

✅ **Active SauceDemo Tests:**
- `auth/saucedemo.cy.ts` - Login tests
- `auth/saucedemo-pom.cy.ts` - Login with Page Object Model
- `shopping/cart.cy.ts` - Shopping cart tests

⏸️ **Disabled Tests** (for custom applications):
- `auth/login.multistep.cy.ts` - Requires custom API endpoints
- `forms/validation.cy.ts` - For custom forms
- `forms/conditional-ui.cy.ts` - For custom conditional UI

## 🏗️ Project Structure

```
/cypress
  /e2e
    auth/
      saucedemo.cy.ts           # SauceDemo login tests
      saucedemo-pom.cy.ts        # SauceDemo with Page Object Model
      login.multistep.cy.ts
    shopping/
      cart.cy.ts                 # SauceDemo cart tests
    forms/
      validation.cy.ts
      conditional-ui.cy.ts
  /fixtures
    saucedemo-users.json         # SauceDemo test users
    users.json
    formData.json
  /pages
    SauceDemoLoginPage.ts        # Page Object for SauceDemo
    SauceDemoInventoryPage.ts    # Page Object for inventory
    LoginPage.ts
    DashboardPage.ts
  /support
    commands.ts
    e2e.ts
cypress.config.ts
```

## 📦 Installation

### Prerequisites

- **Node.js** >= 18.0.0 (Recommended: 20.x LTS)
- **npm** >= 9.0.0

### Installation

```bash
npm install
```

**Having trouble with installation?** Check [SETUP.md](./SETUP.md) for detailed instructions.

### Connect to GitHub

Want to push this project to your GitHub account? 

- **Quick Start:** [QUICK_START_GITHUB.md](./QUICK_START_GITHUB.md) (5 adımda)
- **Detailed Guide:** [GITHUB_SETUP.md](./GITHUB_SETUP.md) (tüm detaylar)

## 🚀 Usage

### Run Tests Locally

```bash
# Open Cypress UI (recommended for first time)
npm run cy:open

# Run SauceDemo tests
npm run cy:run -- --spec "cypress/e2e/auth/saucedemo.cy.ts"

# Run all tests headlessly
npm run cy:run
```

### Test SauceDemo

No local server needed! Tests run against the live SauceDemo website:

```bash
# Open Cypress UI
npm run cy:open

# Click on any SauceDemo test file:
# - auth/saucedemo.cy.ts
# - auth/saucedemo-pom.cy.ts
# - shopping/cart.cy.ts
```

### Generate Reports

```bash
# Merge and generate Mochawesome HTML report
npm run report:merge
npm run report:html

# Generate Allure report
npm run allure:generate
npm run allure:open
```

## 🎯 Features

- ✅ TypeScript support
- ✅ Page Object Model pattern
- ✅ Custom commands with TypeScript types
- ✅ Network interception and waiting strategies
- ✅ Session caching for authentication
- ✅ Comprehensive reporting (Mochawesome & Allure)
- ✅ CI/CD integration (GitHub Actions, GitLab CI, Jenkins)
- ✅ Flaky test prevention with retries
- ✅ Video and screenshot capture

## 📝 Best Practices

### 1. Network Control

Always use `cy.intercept()` and `cy.wait()` instead of arbitrary timeouts:

```typescript
cy.intercept("POST", "/api/auth/login").as("loginApi");
// ... perform action ...
cy.wait("@loginApi").its("response.statusCode").should("eq", 200);
```

### 2. Proper Waiting Model

Use `should()` for automatic retries, not `then()`:

```typescript
// ✅ Good - retries automatically
cy.get('[data-test="submit"]').should("be.enabled");

// ❌ Bad - no retries
cy.get('[data-test="submit"]').then($el => {
  expect($el).to.be.visible;
});
```

### 3. Test Isolation

Use `cy.session()` to cache authentication between tests:

```typescript
cy.session("user", () => {
  cy.request("POST", "/api/auth/login", { email, password });
});
```

### 4. Deterministic Data

Always seed data before tests:

```typescript
beforeEach(() => {
  cy.seedDB();
});
```

### 5. Data Attributes

Use `data-test` attributes for stable selectors:

```typescript
cy.get('[data-test="email"]');
```

### 6. Time Control

Use `cy.clock()` and `cy.tick()` for debounced inputs:

```typescript
cy.clock();
cy.get('[data-test="search"]').type("query");
cy.tick(300);
// Assertions
```

## 🔧 Configuration

Edit `cypress.config.ts` to adjust:

- `baseUrl`: Application URL
- `retries`: Number of retries in CI
- `defaultCommandTimeout`: Default timeout for commands
- `viewportWidth/Height`: Browser viewport size
- `env`: Environment variables

## 🤖 CI/CD Integration

### GitHub Actions

Configure secrets:
- `CYPRESS_ADMIN_USER`
- `CYPRESS_ADMIN_PASS`

### GitLab CI

No additional setup required. Uses Docker image with Cypress pre-installed.

### Jenkins

Install required plugins:
- NodeJS Plugin
- HTML Publisher Plugin

## 📊 Reporting

### Mochawesome

- Location: `mochawesome-report/index.html`
- Features: Charts, embedded screenshots, inline assets

### Allure

- Location: `allure-report/index.html`
- Features: Rich step history, attachments, trends

## 🐛 Troubleshooting

### Flaky Tests Checklist

- [ ] Network requests properly intercepted and waited for
- [ ] No arbitrary `cy.wait()` with milliseconds
- [ ] Using `should()` for assertions with retries
- [ ] Test data is deterministic (seeded)
- [ ] Using `data-test` attributes for selectors
- [ ] Authentication cached with `cy.session()`
- [ ] Animations disabled in test environment

### Common Issues

**Test times out:**
- Increase `defaultCommandTimeout` or `requestTimeout`
- Check if network requests are properly waited for

**Elements not found:**
- Verify `data-test` attributes exist in the application
- Check if element is conditionally rendered and timing is correct

**Authentication fails:**
- Verify `ADMIN_USER` and `ADMIN_PASS` environment variables
- Check if API endpoints exist and are accessible

## 📚 Resources

- [Cypress Documentation](https://docs.cypress.io/)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Page Object Model](https://docs.cypress.io/guides/references/best-practices#Organizing-Tests-Login-Custom-Commands-and-Seeding-State)

## 🤝 Contributing

1. Write tests for new features
2. Follow the Page Object Model pattern
3. Use descriptive test names in Turkish or English
4. Ensure all tests pass locally before committing
5. Update this README if adding new features

## 📄 License

ISC

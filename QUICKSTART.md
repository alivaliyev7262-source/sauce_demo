# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies

```bash
npm install
```

### 2. Update Configuration

Edit `cypress.config.ts` and update the `baseUrl`:

```typescript
baseUrl: "http://localhost:YOUR_PORT"
```

### 3. Add Data Attributes to Your App

Add `data-test` attributes to your HTML elements:

```html
<input data-test="email" type="email" />
<input data-test="password" type="password" />
<button data-test="submit">Login</button>
```

### 4. Create Test Data Endpoints (Optional)

If you're using database seeding:

```javascript
// Add these endpoints to your test server
POST /api/test/seed - Seed database
POST /api/auth/login - Login endpoint
```

### 5. Run Tests

```bash
# Open Cypress UI
npm run cy:open

# Or run headless
npm run cy:run
```

## 📝 Writing Your First Test

Create a new test file in `cypress/e2e/`:

```typescript
describe("My Feature", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should do something", () => {
    cy.get('[data-test="my-element"]').click();
    cy.url().should("include", "/success");
  });
});
```

## 🎯 Common Patterns

### Page Object Pattern

Create a new page object in `cypress/pages/`:

```typescript
export class MyPage {
  visit() { cy.visit("/my-page"); }
  clickButton() { cy.get('[data-test="button"]').click(); }
  getMessage() { return cy.get('[data-test="message"]'); }
}
```

Use it in your tests:

```typescript
import { MyPage } from "../../pages/MyPage";

describe("My Feature", () => {
  const page = new MyPage();
  
  it("should show message", () => {
    page.visit();
    page.clickButton();
    page.getMessage().should("contain", "Success");
  });
});
```

### Custom Commands

Add to `cypress/support/commands.ts`:

```typescript
Cypress.Commands.add("doSomething", (value: string) => {
  // Implementation
});
```

### Network Interception

```typescript
cy.intercept("GET", "/api/data").as("getData");
// ... perform action ...
cy.wait("@getData").its("response.statusCode").should("eq", 200);
```

## 🔧 Environment Variables

Set in `cypress.config.ts`:

```typescript
env: {
  ADMIN_USER: "admin@example.com",
  ADMIN_PASS: "secret",
  API_URL: "http://localhost:3000/api"
}
```

Access in tests:

```typescript
Cypress.env("ADMIN_USER");
```

## 📊 View Reports

### Mochawesome

```bash
npm run report:merge
npm run report:html
# Open mochawesome-report/index.html
```

### Allure

```bash
npm run allure:generate
npm run allure:open
```

## 🐛 Troubleshooting

### Tests are flaky?

1. Use `cy.intercept()` and `cy.wait()` for network requests
2. Don't use `cy.wait(5000)` - use proper selectors with `should()`
3. Use `data-test` attributes instead of CSS classes
4. Seed your database before each test

### Selectors not working?

1. Check that `data-test` attributes exist in your HTML
2. Use the browser DevTools to verify the element exists
3. Try using Cypress's recommended selectors from their docs

### Authentication issues?

1. Verify credentials in `cypress.config.ts`
2. Check that login endpoint exists at `/api/auth/login`
3. Use `cy.session()` to cache authentication

## 📚 Next Steps

- Read the full [README.md](./README.md)
- Check out [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- Explore the example tests in `cypress/e2e/`
- Review Page Objects in `cypress/pages/`

Happy Testing! 🎉

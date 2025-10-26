# Troubleshooting Guide

## ⚠️ Common Issues and Solutions

### 1. "Cannot Connect Base Url" Warning

**Problem:**
```
Warning: Cannot Connect Base Url
Cypress could not verify that this server is running:
http://localhost:3000
```

**Cause:** No application is running on the configured baseUrl port.

**Solutions:**

#### Option A: Start Your Application
Start your web application on port 3000:
```bash
# Example for different frameworks:
npm run dev          # Next.js, Vite
npm start            # React, Angular
npm run serve        # Vue
node server.js       # Node.js
```

#### Option B: Update baseUrl
Edit `cypress.config.ts` to match your app's port:

```typescript
e2e: {
  baseUrl: "http://localhost:3000", // Change to your port (e.g., 8080, 5000)
  // ...
}
```

#### Option C: Disable baseUrl (Not Recommended)
Comment out baseUrl and use absolute URLs in tests:

```typescript
e2e: {
  // baseUrl: "http://localhost:3000",
  // ...
}
```

Then update your test files:
```typescript
cy.visit("http://localhost:3000/login"); // Full URL
```

### 2. Tests Timeout

**Problem:** Tests fail with timeout errors.

**Solutions:**
- Increase timeout in `cypress.config.ts`:
  ```typescript
  defaultCommandTimeout: 10000, // Increase from 8000
  requestTimeout: 15000,
  ```

### 3. Element Not Found

**Problem:** `cy.get('[data-test="element"]')` fails.

**Solutions:**
- Verify the element has `data-test` attribute in your HTML
- Check if element is hidden or conditionally rendered
- Use Cypress's command log to debug
- Wait for element to be visible:
  ```typescript
  cy.get('[data-test="element"]').should('be.visible');
  ```

### 4. Network Request Failures

**Problem:** API calls fail in tests.

**Solutions:**
- Intercept and mock network requests:
  ```typescript
  cy.intercept('GET', '/api/data', { fixture: 'data.json' }).as('getData');
  ```
- Verify API endpoints exist and are accessible
- Check CORS settings for test environment

### 5. Authentication Issues

**Problem:** Login fails in tests.

**Solutions:**
- Verify credentials in `cypress.config.ts` env variables
- Check login endpoint exists: `/api/auth/login`
- Use `cy.session()` to cache authentication
- Consider API-based login instead of UI login for speed

### 6. Flaky Tests

**Problem:** Tests pass sometimes but fail other times.

**Solutions:**
- Always use `cy.intercept()` and `cy.wait()` for network requests
- Never use `cy.wait(5000)` - use proper selectors
- Use `should()` instead of `then()` for assertions
- Seed database before each test
- Use `data-test` attributes for stable selectors

### 7. TypeScript Errors

**Problem:** TypeScript compilation errors in Cypress.

**Solutions:**
- Install TypeScript types:
  ```bash
  npm install --save-dev typescript @types/node
  ```
- Check `tsconfig.json` includes Cypress types
- Restart your IDE/editor

### 8. Import Errors

**Problem:** Module not found errors.

**Solutions:**
- Use relative paths for imports:
  ```typescript
  import { LoginPage } from "../../pages/LoginPage";
  ```
- Check file extensions: `.ts` for TypeScript
- Verify file paths match actual file locations

### 9. Video/Screenshot Not Generated

**Problem:** No videos or screenshots in failure reports.

**Solutions:**
- Enable video in `cypress.config.ts`:
  ```typescript
  video: true,
  ```
- Check `cypress/videos/` and `cypress/screenshots/` directories
- Ensure sufficient disk space

### 10. Reporter Not Working

**Problem:** Mochawesome or Allure reports not generating.

**Solutions:**
- Install reporter dependencies:
  ```bash
  npm install --save-dev mochawesome mochawesome-merge mochawesome-report-generator
  ```
- Run report commands:
  ```bash
  npm run report:merge
  npm run report:html
  ```

## 🔍 Debugging Tips

### Use Cypress Command Log
Click on commands in Cypress UI to see detailed information.

### Enable Debug Mode
```typescript
cy.debug(); // Pause test execution
```

### Take Screenshots Manually
```typescript
cy.screenshot('my-screenshot');
```

### Log to Console
```typescript
cy.log('Debug information');
console.log('Additional debug');
```

### Use Browser DevTools
Open browser DevTools while test is running to inspect network, console, elements.

## 📞 Getting Help

- Check [Cypress Documentation](https://docs.cypress.io/)
- Search [Cypress Discord](https://discord.gg/cypress)
- Review [GitHub Issues](https://github.com/cypress-io/cypress/issues)

## ✅ Pre-Flight Checklist

Before running tests, ensure:
- [ ] Application is running on correct port
- [ ] `baseUrl` in config matches app port
- [ ] All dependencies installed (`npm install`)
- [ ] Database seeded with test data
- [ ] Environment variables configured
- [ ] `data-test` attributes added to HTML elements
- [ ] Network endpoints available and working

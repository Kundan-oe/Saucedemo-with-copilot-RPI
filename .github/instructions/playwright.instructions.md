# Playwright Test Implementation Instructions

## Overview
Comprehensive guidance for implementing Playwright tests following Copilot Governance rules for the Sauce Demo application.

## Rule 1: Test Naming Convention
All tests MUST follow the "Feature: Should..." format for clarity:

### ✅ CORRECT Examples
```typescript
test('Login: Should fail with invalid credentials', ...)
test('Login: Should succeed with valid credentials', ...)
test('Cart: Should add item to cart', ...)
test('Cart: Should display empty cart message', ...)
test('Checkout: Should fail without payment info', ...)
```

### ❌ INCORRECT Examples
```typescript
test('login test', ...)
test('add to cart', ...)
test('checkout flow', ...)  // Too vague
test('Test login', ...)     // Wrong format
```

## Rule 2: File Structure - Positive vs Negative
Enforce strict separation:

### Positive Tests: `*.positive.spec.ts`
- Happy path scenarios
- Success validations
- Expected normal behavior
- File: `tests/saucedemo.positive.spec.ts`

### Negative Tests: `*.negative.spec.ts`
- Error scenarios
- Invalid input handling
- Edge cases and boundary conditions
- File: `tests/saucedemo.negative.spec.ts`

## Locator Strategy (Priority Order)

### Primary: Data-Test Attributes
```typescript
page.locator('[data-test="username"]')
page.locator('[data-test="login-button"]')
page.locator('[data-test="error"]')
```

### Fallback 1: Accessibility Roles
```typescript
page.getByRole('button', { name: /login/i })
page.getByRole('textbox', { name: /username/i })
page.getByRole('alert')
```

### Fallback 2: Placeholders
```typescript
page.getByPlaceholder(/username/i)
page.getByPlaceholder(/password/i)
```

### Recommended Pattern
```typescript
const element = page.locator('[data-test="id"]')
  .or(page.getByRole('button', { name: /text/i }));
```

## Test Fixture Usage

Always use `SauceDemoHelper` factory:
```typescript
import { createSauceDemoHelper } from './fixtures/saucedemo.fixture';

test('Example: Should demonstrate pattern', async ({ page }) => {
  const helper = createSauceDemoHelper(page);
  
  // Chain methods for readability
  await helper.navigateToHomepage();
  await helper.login(username, password);
  // ... assertions
});
```

## Assertion Patterns

### Positive Tests
```typescript
expect(isLoggedIn).toBeTruthy();
expect(productCount).toBeGreaterThanOrEqual(2);
expect(cartCount).not.toBe('0');
```

### Negative Tests
```typescript
const errorMsg = await page.locator('[data-test="error"]').textContent();
expect(errorMsg).toContain('Username and password do not match');

// Or verify error element is visible
const errorElement = page.locator('[data-test="error"]');
await expect(errorElement).toBeVisible();
```

## Test Data Usage

Reference centralized test data:
```typescript
import { TEST_CREDENTIALS, INVALID_CREDENTIALS, SPECIAL_TEST_USERS } from './data/testdata';

// Positive
await helper.login(TEST_CREDENTIALS.standard_user.username, TEST_CREDENTIALS.standard_user.password);

// Negative  
await helper.login(INVALID_CREDENTIALS.invalid_password.username, INVALID_CREDENTIALS.invalid_password.password);

// Edge case
await helper.login(SPECIAL_TEST_USERS.locked_out_user.username, SPECIAL_TEST_USERS.locked_out_user.password);
```

## File Organization Structure

```
tests/
├── saucedemo.positive.spec.ts  (happy path tests)
├── saucedemo.negative.spec.ts  (error scenarios)
├── data/
│   └── testdata.ts             (centralized test data)
└── fixtures/
    └── saucedemo.fixture.ts    (helper methods)
```

---
*Last Updated: 2026-03-03*

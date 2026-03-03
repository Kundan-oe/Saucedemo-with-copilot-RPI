# GitHub Copilot Instructions - Sauce Demo

## 5 Framework Rules

### Rule 1: Always Use AAA Pattern
Every test must follow Arrange-Act-Assert structure:
- **Arrange**: Setup test data and helper
- **Act**: Perform user actions
- **Assert**: Verify expected outcomes

```typescript
test('Feature: Expected behavior', async ({ page }) => {
  const helper = createSauceDemoHelper(page);  // ARRANGE
  await helper.navigateToHomepage();
  await helper.login(user, pass);              // ACT
  expect(await helper.verifyLoggedIn()).toBeTruthy();  // ASSERT
});
```

### Rule 2: Use SauceDemoHelper for All Interactions
Never interact with page directly. Always use helper methods:
```typescript
❌ DON'T: await page.fill('[data-test="username"]', 'user');
✅ DO: await helper.login(user, password);
```

### Rule 3: Name Tests with "Feature: Should..." Format
Test names must clearly describe what is being tested:
```typescript
✅ test('Login: Should fail with invalid credentials', ...)
✅ test('Cart: Should add item to cart', ...)
❌ test('login test', ...)
```

### Rule 4: Separate Positive & Negative Tests
- Create `*.positive.spec.ts` files for happy path scenarios
- Create `*.negative.spec.ts` files for error/edge cases
- Never mix positive and negative tests in same file

### Rule 5: Always Assert on Visible Elements
Use helper methods that verify UI state, not just page state:
```typescript
❌ DON'T: expect(page).toHaveURL(/.*inventory/);
✅ DO: expect(await helper.verifyLoggedIn()).toBeTruthy();
✅ DO: expect(await helper.getErrorMessage()).toContain('...');
```

---

## Naming: `snake-case.ts` | `PascalCase` Class | `camelCase` method

## Positive Test Example
```typescript
test('Login: User logs in with valid credentials', async ({ page }) => {
  const helper = createSauceDemoHelper(page);
  await helper.navigateToHomepage();
  await helper.login(TEST_CREDENTIALS.standard_user.username, TEST_CREDENTIALS.standard_user.password);
  expect(await helper.verifyLoggedIn()).toBeTruthy();
});
```

## Negative Test Example
```typescript
test('Login: Locked out user gets error', async ({ page }) => {
  const helper = createSauceDemoHelper(page);
  await helper.navigateToHomepage();
  await helper.login(SPECIAL_TEST_USERS.locked_out_user.username, SPECIAL_TEST_USERS.locked_out_user.password);
  expect(await page.locator('[data-test="error"]').textContent()).toContain('Sorry, this user has been locked out');
});
```
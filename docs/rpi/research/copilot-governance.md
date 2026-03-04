# Copilot Governance Research - Playwright QA Repository

## Facts

1. **Test Framework**: Playwright v1.58.2 with TypeScript
2. **Application**: Sauce Demo e-commerce test application
3. **Current Structure**: 
   - Only positive tests in `saucedemo.spec.ts` (3 test cases)
   - Reusable `SauceDemoHelper` class with accessibility-first locators
   - Data-test attributes as primary selectors with role-based fallbacks
4. **Governance Rules Established**:
   - Rule 1: Test naming format "Feature: Should..." (descriptive)
   - Rule 2: Separate positive (*.positive.spec.ts) & negative (*.negative.spec.ts) files
5. **Test Data Ready**: `testdata.ts` contains INVALID_CREDENTIALS and SPECIAL_TEST_USERS datasets
6. **Locator Strategy**: Primary (data-test attributes), Fallback (getByRole, getByPlaceholder)

## Assumptions

- Tests should be independent and parallel-safe
- Accessibility-first locators prevent brittle selectors
- Negative tests must validate error messages and rejection flows
- Fixtures need enhancement for negative scenario support

## Unknowns

- Are there flakiness issues with async wait states?
- Does test retry configuration capture transient failures?
- What error assertion patterns are needed for negative tests?
- Are there cross-browser compatibility concerns?

## Risks

1. **File Structure Risk**: Rule 2 currently violated (no negative.spec.ts file exists)
2. **Locator Flakiness**: Fallback chains may fail if UI structure changes
3. **Timeout Coverage**: No explicit timeout handling for locked_out_user scenarios
4. **Error Message Assertions**: No pattern for validating login error messages

## Simple Negative Testcase Example

**Scenario**: Login with invalid credentials should show error message

```typescript
test('Login: Should fail with invalid credentials', async ({ page }) => {
  const helper = createSauceDemoHelper(page);
  
  // Navigate to homepage
  await helper.navigateToHomepage();
  
  // Attempt login with invalid credentials
  await helper.login(
    INVALID_CREDENTIALS.invalid_password.username,
    INVALID_CREDENTIALS.invalid_password.password
  );
  
  // Verify error message is displayed
  const errorMsg = await page.locator('[data-test="error"]')
    .or(page.getByRole('alert'))
    .textContent();
    
  expect(errorMsg).toContain('Username and password do not match');
});
```

## Proposed Governance Files

1. **`tests/saucedemo.negative.spec.ts`** - Create negative test suite with login/checkout error cases
2. - also fix testcase name for saucedemo.spec.ts

---
*Research completed: 2026-03-03 | Status: Ready for Implementation Planning*

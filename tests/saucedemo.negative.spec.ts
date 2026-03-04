import { test, expect } from '@playwright/test';
import { createSauceDemoHelper } from './fixtures/saucedemo.fixture';
import { INVALID_CREDENTIALS, SPECIAL_TEST_USERS } from './data/testdata';

/**
 * Sauce Demo - Negative Test Suite
 * 
 * Error scenario and edge case tests for e-commerce functionality.
 * Following RPI Governance:
 * - Rule 1: Test names follow "Feature: Should fail/show error..." format
 * - Rule 2: Only negative/error scenarios in this file
 */

test.use({
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
});

test.describe('Sauce Demo - Negative Tests', () => {

  /**
   * Test Case 1: Login with Invalid Password
   * 
   * User Story: As a user, I should see an error message when
   * I attempt to login with incorrect password
   * 
   * Acceptance Criteria:
   * - Login attempt with wrong password fails
   * - Error message is displayed
   * - Error message states credentials do not match
   * - User remains on login page
   */
  test('Login: Should fail with invalid password', async ({ page }) => {
    const helper = createSauceDemoHelper(page);

    // Navigate to homepage
    await helper.navigateToHomepage();

    // Attempt login with invalid password
    await helper.login(
      INVALID_CREDENTIALS.invalid_password.username,
      INVALID_CREDENTIALS.invalid_password.password
    );

    // Verify error message is displayed
    const errorElement = page.locator('[data-test="error"]')
      .or(page.getByRole('alert'));
    
    await expect(errorElement).toBeVisible();
    
    const errorMsg = await errorElement.textContent();
    expect(errorMsg).toContain('Username and password do not match');
  });

  /**
   * Test Case 2: Login with Empty Username
   * 
   * User Story: As a user, I should see an error message when
   * I attempt to login with an empty username field
   * 
   * Acceptance Criteria:
   * - Login attempt with empty username fails
   * - Error message is displayed
   * - User remains on login page
   */
  test('Login: Should fail with empty username', async ({ page }) => {
    const helper = createSauceDemoHelper(page);

    // Navigate to homepage
    await helper.navigateToHomepage();

    // Attempt login with empty username
    await helper.login(
      INVALID_CREDENTIALS.empty_username.username,
      INVALID_CREDENTIALS.empty_username.password
    );

    // Verify error message is displayed
    const errorElement = page.locator('[data-test="error"]')
      .or(page.getByRole('alert'));
    
    await expect(errorElement).toBeVisible();
    
    const errorMsg = await errorElement.textContent();
    expect(errorMsg).toContain('Username is required');
  });

  /**
   * Test Case 3: Login with Locked Out User
   * 
   * User Story: As a user with a locked out account, I should see
   * a specific error message preventing my login
   * 
   * Acceptance Criteria:
   * - Login attempt with locked_out_user credentials fails
   * - Specific "locked out" error message is displayed
   * - User remains on login page
   * - Account remains locked (no bypass)
   */
  test('Login: Should show locked out user error message', async ({ page }) => {
    const helper = createSauceDemoHelper(page);

    // Navigate to homepage
    await helper.navigateToHomepage();

    // Attempt login with locked out user
    await helper.login(
      SPECIAL_TEST_USERS.locked_out_user.username,
      SPECIAL_TEST_USERS.locked_out_user.password
    );

    // Verify locked out error message is displayed
    const errorElement = page.locator('[data-test="error"]')
      .or(page.getByRole('alert'));
    
    await expect(errorElement).toBeVisible();
    
    const errorMsg = await errorElement.textContent();
    expect(errorMsg).toContain('locked out');
  });

  /**
   * Test Case 4: Login with Empty Password
   * 
   * User Story: As a user, I should see an error message when
   * I attempt to login with an empty password field
   * 
   * Acceptance Criteria:
   * - Login attempt with empty password fails
   * - Error message is displayed
   * - User remains on login page
   */
  test('Login: Should fail with empty password', async ({ page }) => {
    const helper = createSauceDemoHelper(page);

    // Navigate to homepage
    await helper.navigateToHomepage();

    // Attempt login with empty password
    await helper.login(
      INVALID_CREDENTIALS.empty_password.username,
      INVALID_CREDENTIALS.empty_password.password
    );

    // Verify error message is displayed
    const errorElement = page.locator('[data-test="error"]')
      .or(page.getByRole('alert'));
    
    await expect(errorElement).toBeVisible();
    
    const errorMsg = await errorElement.textContent();
    expect(errorMsg).toContain('Password is required');
  });

  /**
   * Test Case 5: Login with Invalid Username
   * 
   * User Story: As a user, I should see an error message when
   * I attempt to login with a non-existent username
   * 
   * Acceptance Criteria:
   * - Login attempt with invalid username fails
   * - Error message is displayed
   * - User remains on login page
   */
  test('Login: Should fail with invalid username', async ({ page }) => {
    const helper = createSauceDemoHelper(page);

    // Navigate to homepage
    await helper.navigateToHomepage();

    // Attempt login with invalid username
    await helper.login(
      INVALID_CREDENTIALS.invalid_username.username,
      INVALID_CREDENTIALS.invalid_username.password
    );

    // Verify error message is displayed
    const errorElement = page.locator('[data-test="error"]')
      .or(page.getByRole('alert'));
    
    await expect(errorElement).toBeVisible();
    
    const errorMsg = await errorElement.textContent();
    expect(errorMsg).toContain('Username and password do not match');
  });
});

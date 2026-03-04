import { test, expect } from '@playwright/test';
import { createSauceDemoHelper } from './fixtures/saucedemo.fixture';
import { TEST_CREDENTIALS, TEST_DATA } from './data/testdata';

/**
 * Sauce Demo - Positive Test Suite
 * 
 * Happy path test cases for e-commerce functionality.
 * Following RPI Governance:
 * - Rule 1: Test names follow "Feature: Should..." format
 * - Rule 2: Only positive/success scenarios in this file
 */

test.use({
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
});

test.describe('Sauce Demo - Positive Tests', () => {

  /**
   * Test Case 1: Login Success
   * 
   * User Story: As a shopper, I want to log in to the store
   * so that I can access my account.
   * 
   * Acceptance Criteria:
   * - Login page displays username and password fields
   * - User can enter valid credentials
   * - Login button is clickable
   * - Successful login redirects to inventory page
   */
  test('Login: Should succeed with valid credentials', async ({ page }) => {
    const helper = createSauceDemoHelper(page);

    // Navigate to homepage
    await helper.navigateToHomepage();

    // Attempt login with standard demo credentials
    await helper.login(
      TEST_CREDENTIALS.standard_user.username,
      TEST_CREDENTIALS.standard_user.password
    );

    // Verify logged in by checking inventory page
    const isLoggedIn = await helper.verifyLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  /**
   * Test Case 2: Browse Products
   * 
   * User Story: As a shopper, I want to view available products
   * so that I can decide what to purchase.
   * 
   * Acceptance Criteria:
   * - Login succeeds
   * - Products are displayed in inventory
   * - Product list is not empty
   * - Multiple products are visible
   */
  test('Browse: Should display product inventory', async ({ page }) => {
    const helper = createSauceDemoHelper(page);

    // Navigate and login
    await helper.navigateToHomepage();
    await helper.login(
      TEST_CREDENTIALS.standard_user.username,
      TEST_CREDENTIALS.standard_user.password
    );

    // Get count of displayed products
    const productCount = await helper.getProductCount();

    // Verify at least 2 products are displayed
    expect(productCount).toBeGreaterThanOrEqual(2);
  });

  /**
   * Test Case 3: Add to Cart
   * 
   * User Story: As a shopper, I want to add products to my cart
   * so that I can purchase them.
   * 
   * Acceptance Criteria:
   * - Login succeeds
   * - Products are displayed
   * - User can click "Add to cart" button
   * - Cart count increases
   * - Cart is accessible
   */
  test('Cart: Should add item and verify count', async ({ page }) => {
    const helper = createSauceDemoHelper(page);

    // Navigate and login
    await helper.navigateToHomepage();
    await helper.login(
      TEST_CREDENTIALS.standard_user.username,
      TEST_CREDENTIALS.standard_user.password
    );

    // Add product to cart
    await helper.addProductToCart(TEST_DATA.products.backpack);

    // Verify cart count updated
    const cartCount = await helper.getCartCount();
    expect(cartCount).toBeTruthy();

    // Open cart and verify
    await helper.openCart();
    const cartDisplayed = await helper.verifyCartDisplayed();
    expect(cartDisplayed).toBeTruthy();
  });
});

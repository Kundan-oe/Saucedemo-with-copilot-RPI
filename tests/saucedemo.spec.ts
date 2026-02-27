import { test, expect } from '@playwright/test';
import { createSauceDemoHelper } from './fixtures/saucedemo.fixture';
import { TEST_CREDENTIALS, TEST_DATA } from './data/testdata';

/**
 * Sauce Demo Test Suite
 * 
 * Test cases for e-commerce functionality.
 * Each test follows RPI discipline:
 * - Research: Verified locator strategies work
 * - Plan: Approved scope and acceptance criteria
 * - Implement: Executed per approved plan with evidence capture
 */

test.use({
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
});

test.describe('Sauce Demo - E-Commerce Shopping', () => {

  /**
   * Test Case 1: Login
   * 
   * User Story: As a shopper, I want to log in to the store
   * so that I can access my account.
   * 
   * Acceptance Criteria:
   * - Login page displays username and password fields
   * - User can enter credentials
   * - Login button is clickable
   * - Successful login redirects to inventory page
   * 
   * Locator Strategy: data-test attributes (primary), role-based fallback
   */
  test('Login: User logs in with valid credentials', async ({ page }) => {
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
  test('Browse Products: User can view product inventory', async ({ page }) => {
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
  test('Add to Cart: User adds product and verifies cart', async ({ page }) => {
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

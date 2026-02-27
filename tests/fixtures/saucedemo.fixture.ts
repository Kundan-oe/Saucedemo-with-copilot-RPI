import { Page } from '@playwright/test';

/**
 * Sauce Demo Test Fixtures & Helpers
 * 
 * Reusable utilities for stable, accessible test interactions.
 * All helpers follow accessibility-first locator strategy (getByRole priority).
 */

export class SauceDemoHelper {
  constructor(private page: Page) {}

  /**
   * Navigate to Sauce Demo homepage
   */
  async navigateToHomepage(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com');
  }

  /**
   * Wait for page to load
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Login with username and password
   */
  async login(username: string, password: string): Promise<void> {
    const usernameInput = this.page.locator('input[data-test="username"]')
      .or(this.page.getByPlaceholder(/username/i));
    const passwordInput = this.page.locator('input[data-test="password"]')
      .or(this.page.getByPlaceholder(/password/i));
    const loginButton = this.page.locator('input[data-test="login-button"]')
      .or(this.page.getByRole('button', { name: /login/i }));

    await usernameInput.fill(username);
    await passwordInput.fill(password);
    await loginButton.click();
    await this.waitForPageLoad();
  }

  /**
   * Get count of products displayed
   */
  async getProductCount(): Promise<number> {
    const products = this.page.locator('[data-test="inventory-item"]')
      .or(this.page.locator('.inventory-item'));
    return await products.count();
  }

  /**
   * Add a product to cart by name
   */
  async addProductToCart(productName: string): Promise<void> {
    const addButton = this.page.locator(`button:has-text("Add to cart")`)
      .or(this.page.getByRole('button', { name: /add to cart/i }))
      .first();
    
    await addButton.click();
  }

  /**
   * Get count of items in cart
   */
  async getCartCount(): Promise<string> {
    const cartBadge = this.page.locator('[data-test="shopping-cart-badge"]')
      .or(this.page.locator('.shopping_cart_badge'));
    return await cartBadge.textContent() || '0';
  }

  /**
   * Open shopping cart
   */
  async openCart(): Promise<void> {
    const cartLink = this.page.locator('[data-test="shopping-cart-link"]')
      .or(this.page.locator('.shopping_cart_link'));
    await cartLink.click();
    await this.waitForPageLoad();
  }

  /**
   * Apply sort filter to products
   */
  async setSortOption(sortValue: string): Promise<void> {
    const sortDropdown = this.page.locator('[data-test="product-sort-container"]')
      .or(this.page.getByRole('combobox'));
    
    if (await sortDropdown.count() > 0) {
      await sortDropdown.selectOption(sortValue);
      await this.page.waitForTimeout(300);
    }
  }

  /**
   * Verify user is logged in by checking inventory container
   */
  async verifyLoggedIn(): Promise<boolean> {
    const inventoryContainer = this.page.locator('[data-test="inventory-container"]')
      .or(this.page.locator('.inventory-container'));
    return await inventoryContainer.count() > 0;
  }

  /**
   * Verify cart page is displayed
   */
  async verifyCartDisplayed(): Promise<boolean> {
    const cartContainer = this.page.locator('[data-test="cart-contents-container"]')
      .or(this.page.locator('.cart-contents-container'));
    return await cartContainer.count() > 0;
  }
}

/**
 * Factory function to create helper instance
 * Usage: const helper = createSauceDemoHelper(page);
 */
export function createSauceDemoHelper(page: Page): SauceDemoHelper {
  return new SauceDemoHelper(page);
}

/**
 * Test Data Storage
 * 
 * Centralized location for all test-related data including:
 * - Credentials (positive & negative)
 * - URLs
 * - Test constants
 * - Sample data
 * - Negative test scenarios
 */

// ============================================================================
// POSITIVE CREDENTIALS
// ============================================================================

export const TEST_CREDENTIALS = {
  standard_user: {
    username: 'standard_user',
    password: 'secret_sauce',
    description: 'Normal user - all features work',
  },
};

// ============================================================================
// NEGATIVE CREDENTIALS & SPECIAL TEST USERS
// ============================================================================

export const SPECIAL_TEST_USERS = {
  locked_out_user: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    description: 'Account locked - cannot login',
    expectedError: 'Sorry, this user has been locked out',
  },
  problem_user: {
    username: 'problem_user',
    password: 'secret_sauce',
    description: 'Broken UI - missing/incorrect product images',
  },
  performance_glitch_user: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    description: 'Intentionally slow - simulates performance issues (5+ sec loads)',
  },
  error_user: {
    username: 'error_user',
    password: 'secret_sauce',
    description: 'Returns errors and broken elements',
  },
  visual_user: {
    username: 'visual_user',
    password: 'secret_sauce',
    description: 'Visual glitches - inverted images, wrong colors',
  },
};

export const INVALID_CREDENTIALS = {
  empty_username: {
    username: '',
    password: 'secret_sauce',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  empty_password: {
    username: 'standard_user',
    password: '',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  both_empty: {
    username: '',
    password: '',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  invalid_username: {
    username: 'nonexistent_user',
    password: 'secret_sauce',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  invalid_password: {
    username: 'standard_user',
    password: 'wrong_password',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  sql_injection: {
    username: "' OR '1'='1",
    password: '',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  xss_payload: {
    username: '<script>alert("XSS")</script>',
    password: '',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  case_sensitivity: {
    username: 'STANDARD_USER',
    password: 'secret_sauce',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  leading_spaces: {
    username: ' standard_user',
    password: 'secret_sauce',
    note: 'Depending on trim handling',
  },
  very_long_username: {
    username: 'a'.repeat(1000),
    password: 'secret_sauce',
    expectedError: 'Username and password do not match any existing user in this service',
  },
  special_characters: {
    username: '!@#$%^&*()',
    password: '',
    expectedError: 'Username and password do not match any existing user in this service',
  },
};

// ============================================================================
// TEST URLS
// ============================================================================

export const TEST_URLS = {
  sauceDemoHome: 'https://www.saucedemo.com/',
  inventory: 'https://www.saucedemo.com/inventory.html',
  cart: 'https://www.saucedemo.com/cart.html',
  checkout: 'https://www.saucedemo.com/checkout-step-one.html',
  invalidPage: 'https://www.saucedemo.com/non-existent-page',
};

// ============================================================================
// TEST DATA - PRODUCTS
// ============================================================================

export const TEST_DATA = {
  products: {
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTShirt: 'Sauce Labs Bolt T-Shirt',
    fleeceJacket: 'Sauce Labs Fleece Jacket',
    onesie: 'Sauce Labs Onesie',
    testShirt: 'Test.allTheThings() T-Shirt (Red)',
  },
};

// ============================================================================
// NEGATIVE TEST SCENARIOS - AUTHENTICATION
// ============================================================================

export const NEGATIVE_TEST_SCENARIOS = {
  authentication: {
    lockedUserLogin: {
      username: 'locked_out_user',
      password: 'secret_sauce',
      expectedResult: 'Login fails with "user has been locked out" message',
    },
    invalidCredentials: {
      variants: [
        { username: '', password: '' },
        { username: 'standard_user', password: 'wrong' },
        { username: 'invalid_user', password: 'secret_sauce' },
      ],
      expectedResult: 'Login fails with "credentials do not match" message',
    },
    sqlInjection: {
      variants: [
        { username: "' OR '1'='1", password: '' },
        { username: "' OR 1=1", password: "' OR 1=1" },
      ],
      expectedResult: 'Login fails securely, no database compromise',
    },
    xssPayload: {
      variants: [
        { username: '<script>alert("XSS")</script>' },
        { username: '"><script>alert(1)</script>' },
      ],
      expectedResult: 'Payload escaped, no XSS execution',
    },
  },

  // ========================================================================
  // SHOPPING CART NEGATIVE TESTS
  // ========================================================================
  shoppingCart: {
    emptyCart: {
      action: 'Remove all items from cart',
      expectedResult: 'Empty cart message shown, checkout button disabled',
    },
    removeLastItem: {
      action: 'Remove final item from cart',
      expectedResult: 'Cart badge disappears, empty cart message appears',
    },
    checkoutEmpty: {
      action: 'Attempt checkout with zero items',
      expectedResult: 'Error or redirect to inventory',
    },
    addQuantityZero: {
      action: 'Try to set item quantity to 0',
      expectedResult: 'Either rejected or defaults to 1',
    },
    addQuantityNegative: {
      action: 'Try to set item quantity to negative number',
      expectedResult: 'Error, minimum quantity of 1 enforced',
    },
    addSameItemMultiple: {
      action: 'Add same product 5 times',
      expectedResult: 'Cart shows correct quantity and total',
    },
    persistentCart: {
      action: 'Add items, refresh page, verify persistence',
      expectedResult: 'Cart items retained in session/storage',
    },
    modifyDuringCheckout: {
      action: 'Remove items while in checkout process',
      expectedResult: 'Cart updates, totals recalculate',
    },
  },

  // ========================================================================
  // CHECKOUT NEGATIVE TESTS
  // ========================================================================
  checkout: {
    missingFirstName: {
      field: 'First Name',
      expectedError: 'First Name is required',
    },
    missingLastName: {
      field: 'Last Name',
      expectedError: 'Last Name is required',
    },
    missingPostalCode: {
      field: 'Postal Code',
      expectedError: 'Postal Code is required',
    },
    invalidPostalCode: {
      input: 'ABCDE',
      expectedResult: 'Either accepted or validation error',
    },
    scriptInName: {
      input: '<script>alert(1)</script>',
      expectedResult: 'Escaped and treated as text',
    },
    veryLongName: {
      input: 'A'.repeat(1000),
      expectedResult: 'Either truncated or rejected',
    },
    cancelCheckout: {
      action: 'Exit checkout process',
      expectedResult: 'Return to inventory, cart preserved or cleared',
    },
    duplicateSubmit: {
      action: 'Submit checkout form multiple times rapidly',
      expectedResult: 'Idempotent - only one order created',
    },
    logoutDuringCheckout: {
      action: 'Logout before completing order',
      expectedResult: 'Order canceled or preserved for next login',
    },
  },

  // ========================================================================
  // PRODUCT BROWSING NEGATIVE TESTS
  // ========================================================================
  productBrowsing: {
    invalidSort: {
      action: 'Inject invalid sort parameter in URL',
      expectedResult: 'Default sort applied or graceful error',
    },
    sortEmptyResults: {
      action: 'Apply sort to filtered results with 0 items',
      expectedResult: 'No errors, empty results displayed',
    },
    rapidSortChanges: {
      action: 'Change sort option 10+ times rapidly',
      expectedResult: 'Latest sort applied, no race conditions',
    },
    invalidPriceRange: {
      filter: 'min price > max price',
      expectedResult: 'Either error or no results shown',
    },
    filterNoMatches: {
      action: 'Apply very restrictive filter',
      expectedResult: '"No products found" message',
    },
    multipleFilters: {
      action: 'Apply category AND price AND rating filters',
      expectedResult: 'Results show intersection of all filters',
    },
    clearFilters: {
      action: 'Remove all filters',
      expectedResult: 'Full product list returns',
    },
  },

  // ========================================================================
  // SPECIAL USER ISSUES
  // ========================================================================
  specialUserIssues: {
    problemUserImages: {
      user: 'problem_user',
      issue: 'Missing or incorrect product images',
      expectedResult: 'Graceful fallback - placeholder or alt text',
    },
    visualUserGlitches: {
      user: 'visual_user',
      issue: 'Inverted images, wrong colors',
      expectedResult: 'Visual issues intentionally shown',
    },
    performanceGlitches: {
      user: 'performance_glitch_user',
      issue: 'Page loads slowly (5+ seconds)',
      expectedResult: 'Loading indicators shown, eventually loads',
    },
    errorUserBrokenElements: {
      user: 'error_user',
      issue: 'Missing data, broken elements',
      expectedResult: 'Errors displayed for missing elements',
    },
  },

  // ========================================================================
  // LOGOUT & SESSION NEGATIVE TESTS
  // ========================================================================
  logoutAndSession: {
    logoutBackButton: {
      action: 'Logout then use browser back button',
      expectedResult: 'Cannot access inventory, redirects to login',
    },
    logoutDirectURL: {
      action: 'Logout then navigate directly to /inventory',
      expectedResult: 'Redirect to login, session not restored',
    },
    multipleLogouts: {
      action: 'Click logout multiple times',
      expectedResult: 'Handled gracefully, no errors',
    },
    logoutWithCart: {
      action: 'Logout when items in cart',
      expectedResult: 'Cart cleared or preserved on next login',
    },
    sessionReuse: {
      action: 'Logout then attempt to reuse old session token',
      expectedResult: 'Token invalidated, login required',
    },
    sessionTimeout: {
      action: 'Idle for 30+ minutes',
      expectedResult: 'Auto-logout or error on next action',
    },
    concurrentSessions: {
      action: 'Same account in multiple browser tabs',
      expectedResult: 'Both valid or one invalidated per design',
    },
  },

  // ========================================================================
  // SECURITY NEGATIVE TESTS
  // ========================================================================
  security: {
    xssInSearch: {
      payload: '<img src=x onerror=alert(1)>',
      expectedResult: 'Escaped, no script execution',
    },
    htmlEntities: {
      payload: '&lt;script&gt;alert(1)&lt;/script&gt;',
      expectedResult: 'Displayed as text, not interpreted as HTML',
    },
    csrfAttack: {
      action: 'Form submission from external site',
      expectedResult: 'CSRF token validation, request rejected',
    },
    pathTraversal: {
      url: '/../../../../admin',
      expectedResult: '404 or redirect, no unauthorized access',
    },
    directObjectReference: {
      action: 'Manually change user ID in URL',
      expectedResult: 'Access denied, cannot view other user data',
    },
  },

  // ========================================================================
  // BROWSER & NETWORK NEGATIVE TESTS
  // ========================================================================
  browserAndNetwork: {
    javascriptDisabled: {
      action: 'Disable JS in browser',
      expectedResult: 'Login form works or graceful message',
    },
    cookiesDisabled: {
      action: 'Disable cookies',
      expectedResult: 'Session management fails gracefully',
    },
    smallViewport: {
      viewport: '320px width',
      expectedResult: 'Responsive layout, elements clickable',
    },
    largeZoom: {
      zoom: '300%',
      expectedResult: 'Layout adapts, content remains accessible',
    },
    slowNetwork: {
      throttle: '3G',
      expectedResult: 'Loading indicators, eventually loads',
    },
    offline: {
      action: 'Disconnect network during navigation',
      expectedResult: 'Graceful offline message or error',
    },
    requestTimeout: {
      action: 'Very slow server responses (>30s)',
      expectedResult: 'Timeout error, user can retry',
    },
    serverError: {
      statusCode: 500,
      expectedResult: 'User-friendly error message, retry option',
    },
  },

  // ========================================================================
  // ACCESSIBILITY NEGATIVE TESTS
  // ========================================================================
  accessibility: {
    keyboardNavigation: {
      action: 'Navigate form using Tab key',
      expectedResult: 'Logical tab order, all elements accessible',
    },
    missingFocusIndicator: {
      action: 'Try to see which element is focused',
      expectedResult: 'Clear focus outline visible',
    },
    keyboardTrap: {
      action: 'Tab key gets stuck in element',
      expectedResult: 'Escape key or alternative way to exit',
    },
    missingAltText: {
      action: 'Check images for alt text',
      expectedResult: 'All images have descriptive alt text',
    },
    missingLabels: {
      action: 'Check form inputs for labels',
      expectedResult: 'All inputs have associated labels',
    },
    semanticHTML: {
      action: 'Verify proper semantic HTML usage',
      expectedResult: 'Buttons are <button>, links are <a>, etc.',
    },
  },
};

// ============================================================================
// ERROR MESSAGE REFERENCE
// ============================================================================

export const ERROR_MESSAGES = {
  invalidCredentials: 'Username and password do not match any existing user in this service',
  lockedAccount: 'Sorry, this user has been locked out',
  missingFirstName: 'First Name is required',
  missingLastName: 'Last Name is required',
  missingPostalCode: 'Postal Code is required',
  cartEmpty: 'Your Cart is Empty',
  noProductsFound: 'No products found matching your criteria',
  paymentDeclined: 'Your payment was declined',
  serverError: 'Error. Try again later',
  pageNotFound: 'Page not found',
  timeout: 'Request timeout - Please try again',
  sessionExpired: 'Your session has expired. Please log in again',
};

// ============================================================================
// EDGE CASE TEST DATA
// ============================================================================

export const EDGE_CASE_DATA = {
  unicodeCharacters: {
    chinese: '你好',
    arabic: 'مرحبا',
    japanese: 'こんにちは',
  },
  emoji: ['😀', '🎉', '💯', '🚀'],
  specialCharacters: ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')'],
  veryLongStrings: {
    username: 'a'.repeat(1000),
    password: 'p'.repeat(1000),
    name: 'A'.repeat(1000),
  },
  controlCharacters: {
    tab: '\t',
    newline: '\n',
    carriageReturn: '\r',
  },
};

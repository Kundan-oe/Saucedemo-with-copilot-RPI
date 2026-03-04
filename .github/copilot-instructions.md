# GitHub Copilot Instructions - Sauce Demo

## 2 Framework Rules

### Rule 1: Name Tests with "Feature: Should..." Format
Test names must clearly describe what is being tested:
```typescript
✅ test('Login: Should fail with invalid credentials', ...)
✅ test('Cart: Should add item to cart', ...)
❌ test('login test', ...)
```

### Rule 2: Separate Positive & Negative Tests
- Create `*.positive.spec.ts` files for happy path scenarios
- Create `*.negative.spec.ts` files for error/edge cases
- Never mix positive and negative tests in same file
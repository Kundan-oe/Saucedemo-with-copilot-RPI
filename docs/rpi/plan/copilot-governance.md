# Copilot Governance Plan - Playwright QA Repository

## Files to Create/Update

### 1. `tests/saucedemo.positive.spec.ts` (Update/Rename)
**Purpose**: Consolidate positive test cases following Rule 1 naming format
**Enforcement**: Test names must follow "Feature: Should..." pattern
**Action**: Rename existing saucedemo.spec.ts → saucedemo.positive.spec.ts and update test names

### 2. `tests/saucedemo.negative.spec.ts` (Create)
**Purpose**: Implement login error scenarios using INVALID_CREDENTIALS dataset
**Enforcement**: Only negative/error path tests, never mixed with positive tests
**Content**: Min 3 test cases (invalid password, locked_out_user, empty fields)

## Ordered Implementation Steps

1. Create saucedemo.negative.spec.ts with login error test cases
2. Rename saucedemo.spec.ts → saucedemo.positive.spec.ts
3. Update test names in positive.spec.ts to "Feature: Should..." format
4. Create COPILOT_PATTERNS.md with locator strategy and assertion guidelines
5. Run test suite to verify both files execute independently
6. Update playwright.config.ts testDir or test name patterns if needed

## Acceptance Criteria

- ✅ saucedemo.negative.spec.ts contains 3+ error test cases
- ✅ All test names follow "Feature: Should..." naming convention
- ✅ File structure enforces Rule 2 (positive vs negative separation)
- ✅ `npm test` or `playwright test` runs all tests without conflicts
- ✅ COPILOT_PATTERNS.md documents locator priority and assertion styles

## Rollback Criteria

- If Test Suite Fails: Revert file renames, restore saucedemo.spec.ts
- If Naming Conflicts: Ensure testDir config properly isolates .positive.spec.ts and .negative.spec.ts
- If Fixtures Break: Verify SauceDemoHelper methods handle both positive & negative paths

---
*Plan created: 2026-03-03 | Next stage: Implementation*

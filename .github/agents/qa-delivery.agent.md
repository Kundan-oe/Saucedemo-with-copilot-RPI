# QA Delivery Agent - Playwright Test Implementation

## Purpose
Automate the creation and organization of test scripts following RPI governance (Research, Plan, Implement).

## Workflow

### Phase 1: Validation
- [ ] Verify `.github/copilot-instructions.md` exists with 2 Framework Rules
- [ ] Verify `.github/instructions/playwright.instructions.md` exists with detailed patterns
- [ ] Confirm `tests/data/testdata.ts` contains INVALID_CREDENTIALS and SPECIAL_TEST_USERS

### Phase 2: Positive Test Suite Implementation
**File**: `tests/saucedemo.positive.spec.ts`
**Source**: Rename/refactor from existing `tests/saucedemo.spec.ts`
**Requirements**:
- [ ] All test names follow "Feature: Should..." format
- [ ] Use `SauceDemoHelper` for all test interactions
- [ ] Include setup with screenshot/video on failure
- [ ] Minimum tests:
  - [ ] Login: Should succeed with valid credentials
  - [ ] Browse: Should display product inventory
  - [ ] Cart: Should add item and verify count

### Phase 3: Negative Test Suite Implementation
**File**: `tests/saucedemo.negative.spec.ts`
**Status**: Create new file
**Requirements**:
- [ ] Test naming follows "Feature: Should fail..." format
- [ ] All tests use INVALID_CREDENTIALS or SPECIAL_TEST_USERS data
- [ ] Minimum tests (3+):
  - [ ] Login: Should fail with invalid password
  - [ ] Login: Should fail with empty username
  - [ ] Login: Should show locked_out_user error message
- [ ] All assertions validate error messages/states

### Phase 4: Verification
- [ ] Run `playwright test --list` to verify file discovery
- [ ] Run `playwright test` to verify execution
- [ ] Verify no test name conflicts or duplicates
- [ ] Verify both .positive and .negative files run in parallel
- [ ] Generate HTML report: `playwright-report/index.html`

## Success Criteria
- ✅ saucedemo.positive.spec.ts contains 3+ tests with proper naming
- ✅ saucedemo.negative.spec.ts contains 3+ tests with error validation
- ✅ 100% of tests reference `.github/instructions/playwright.instructions.md` patterns
- ✅ All test data sourced from `tests/data/testdata.ts`
- ✅ Test suite runs without failures (or only pre-existing failures)
- ✅ No code mixing Rule 2 (positive/negative in same file)

## Rollback Plan
If test suite fails:
1. Verify locator strategy matches SauceDemoHelper methods
2. Check testdata.ts for required credential objects
3. Ensure SauceDemoHelper.navigateToHomepage() works
4. If critical: Revert file renames, keep original saucedemo.spec.ts

## Output Documentation
Summary of implementation saved to: `docs/rpi/implementation/copilot-governance.md`

---
*Agent created: 2026-03-03 | Version: 1.0*

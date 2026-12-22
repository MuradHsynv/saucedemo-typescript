# saucedemo-playwright-ts

[![Playwright tests](https://github.com/MuradHsynv/saucedemo-typescript/actions/workflows/playwright.yml/badge.svg)](https://github.com/MuradHsynv/saucedemo-typescript/actions/workflows/playwright.yml)

TypeScript test automation framework for [SauceDemo](https://www.saucedemo.com) built with Playwright.

A TypeScript port of the existing JavaScript TAF, adding static typing, interfaces, abstract classes, enums, generic types, and decorators.

## Stack

- [Playwright](https://playwright.dev) — browser automation
- [TypeScript 5.4](https://www.typescriptlang.org) — type safety
- Node.js

## Project Structure

```
src/
  pages/
    BasePage.ts       # abstract class implementing IPage interface
    LoginPage.ts
    InventoryPage.ts
    CartPage.ts
    CheckoutPage.ts
  types/
    index.ts          # enums, interfaces, union & generic types
  utils/
    decorators.ts     # @step decorator for Playwright HTML report
tests/
  global-setup.ts     # login once, save auth state
  login.spec.ts
  inventory.spec.ts
fixtures.ts           # typed Playwright fixtures
data/
  formData.json
playwright.config.ts
```

## TypeScript Features Used

| Feature | Where |
|---|---|
| Abstract class | `BasePage` — enforces `goto()` on every page |
| Interface | `IPage`, `CheckoutInfo` |
| Enum | `SortOption` — sort dropdown values |
| Literal union type | `CartAction` — `'checkout' \| 'continue-shopping'` |
| Generic union type | `TestResult<T>` — discriminated success/error wrapper |
| Generic method | `InventoryPage.getItemsAs<T>()` |
| Decorator | `@step` — wraps methods in named Playwright report steps |

## Setup

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` and fill in your credentials:

```
APP_USERNAME=standard_user
APP_PASSWORD=secret_sauce
```

## Running Tests

```bash
# Run all tests
npm test

# Run headed
npm run test:headed

# Open last HTML report
npm run report
```

## How the `@step` Decorator Works

Placing `@step` above any async page method wraps its body in `test.step()`. The step name is auto-generated as `ClassName.methodName` (e.g. `CartPage.perform`) and appears as a collapsible, timed row in the Playwright HTML report — no manual `test.step()` calls needed in tests.

```ts
@step
async sort(val: SortOption): Promise<void> { ... }
// Shows as "InventoryPage.sort" in the report
```

import { test, expect } from '../fixtures';

test.describe('SauceDemo UI Testing', () => {

  test.describe('Login Page Testing', () => {
    // Reset storage state so login tests always start unauthenticated
    test.use({ storageState: { cookies: [], origins: [] } });

    test('valid credentials navigate to inventory', async ({ loginPage, page }) => {
      await loginPage.goto();
      await loginPage.login(process.env.APP_USERNAME ?? '', process.env.APP_PASSWORD ?? '');
      await expect(page, 'Should navigate to inventory page after login').toHaveURL(/inventory/);
      await expect(page.locator('.title'), 'Inventory page title should be "Products"').toHaveText('Products');
    });

    test('invalid credentials gives error message', async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(process.env.APP_USERNAME ?? '', 'wrong_password');
      const err = await loginPage.getError();
      expect(err, 'Error message should indicate invalid credentials').toContain('Username and password do not match');
    });

    test('locked-out user sees error', async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login('locked_out_user', process.env.APP_PASSWORD ?? '');
      const err = await loginPage.getError();
      expect(err, 'Locked out user should see the locked error').toContain('locked out');
    });
  });

});

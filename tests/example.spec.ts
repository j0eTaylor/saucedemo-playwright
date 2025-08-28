import { test, expect } from '@playwright/test';

test('Can login', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle(/Swag Labs/);
});

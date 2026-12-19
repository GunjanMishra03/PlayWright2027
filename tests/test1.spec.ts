import { expect, test } from '@playwright/test';

test('opens the Rahul Shetty Academy login practice page', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await expect(page).toHaveURL(/loginpagePractise/);
  await expect(page.getByRole('textbox', { name: 'Username:' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password:' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();

  // Keep the browser open briefly for manual viewing.
  await page.waitForTimeout(3000);
});


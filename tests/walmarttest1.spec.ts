import { test, expect } from '@playwright/test';

test('searches Walmart for Halloween', async ({ page }) => {
  await page.goto('https://www.walmart.com/');
  await page.getByRole('button', { name: /departments/i }).click();
  const search = page.getByRole('combobox', { name: 'Search' });
  await search.fill('halloween');
  await search.press('Enter');
  await expect(page).toHaveURL(/search.*halloween|halloween.*search/i, {
    timeout: 20_000,
  });
});
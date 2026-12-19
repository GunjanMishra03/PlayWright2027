import { test, expect } from '@playwright/test';

test('opens the Amazon homepage', async ({ page }) => {
  await page.goto('https://www.amazon.com');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Amazon/);
});

//Test for searching a product on Amazon
test('searches Amazon for a Playwright book', async ({ page }) => {
  await page.goto('https://www.amazon.com');
  // Type the product name in the search bar
  await page.fill('#twotabsearchtextbox', 'Playwright Book');
  // Click the search button
  await page.click('#nav-search-submit-button');
  // Expect the search results page to be visible
  await expect(page.getByRole('heading', { name: 'Playwright Book' })).toBeVisible();
});
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

interface Credentials {
  name: string;
  email: string;
  password: string;
  phone: string;
}

function loadCredentials(): Credentials {
  const credentialsPath = resolve(__dirname, 'credentials.json');
  let parsed: unknown;

  try {
    parsed = JSON.parse(readFileSync(credentialsPath, 'utf8'));
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throw new Error(
        `Credentials file not found at ${credentialsPath}. Copy credentials.example.json to credentials.json and fill it in.`,
      );
    }
    throw error;
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('name' in parsed) ||
    !('email' in parsed) ||
    !('password' in parsed) ||
    !('phone' in parsed) ||
    typeof parsed.name !== 'string' ||
    typeof parsed.email !== 'string' ||
    typeof parsed.password !== 'string' ||
    typeof parsed.phone !== 'string' ||
    !parsed.name.trim() ||
    !parsed.email.trim() ||
    !parsed.password ||
    !parsed.phone.trim()
  ) {
    throw new Error(
      `Invalid credentials in ${credentialsPath}. Provide non-empty string values for name, email, password, and phone.`,
    );
  }

  return {
    name: parsed.name,
    email: parsed.email,
    password: parsed.password,
    phone: parsed.phone,
  };
}

test('books Dilli Diwali Mela in EventHub', async ({ page }) => {
  const { name, email, password, phone } = loadCredentials();

  await page.goto('https://rahulshettyacademy.com/practice');

  const eventHubCard = page
    .getByRole('heading', { name: 'EventHub', exact: true })
    .locator('xpath=../../..');
  await eventHubCard.getByRole('button', { name: 'Start Practicing' }).click();

  const signupPagePromise = page.waitForEvent('popup');
  await page.getByRole('textbox', { name: 'Your Name*' }).fill(name);
  await page.getByRole('textbox', { name: 'Your Email*' }).fill(email);
  await page.getByRole('button', { name: 'Verify & Continue' }).click();
  const eventHubPage = await signupPagePromise;

  await eventHubPage.getByRole('textbox', { name: 'Email' }).fill(email);
  await eventHubPage.getByRole('textbox', { name: 'Password' }).fill(password);
  await eventHubPage.getByRole('button', { name: 'Sign In' }).click();

  await eventHubPage.getByRole('link', { name: /View all/ }).click();
  await eventHubPage.getByRole('img', { name: 'Dilli Diwali Mela' }).click();

  const eventCard = eventHubPage
    .getByRole('article')
    .filter({ hasText: 'Dilli Diwali Mela' });
  await eventCard.getByTestId('book-now-btn').click();

  const increaseTickets = eventHubPage.getByRole('button', { name: '+' });
  await increaseTickets.click();
  await increaseTickets.click();

  await eventHubPage.getByRole('textbox', { name: 'Full Name*' }).fill(name);
  await eventHubPage.getByTestId('customer-email').fill(email);
  await eventHubPage.getByRole('textbox', { name: 'Phone Number*' }).fill(phone);
  await expect(eventHubPage.getByRole('button', { name: 'Confirm Booking' })).toBeEnabled();
  await eventHubPage.getByRole('button', { name: 'Confirm Booking' }).click();
});

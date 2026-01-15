import { test, expect } from '@playwright/test';

test('Users can navigate through all pages', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('link-about').click();
  await expect(page.getByTestId('about-wrapper')).toBeVisible();
  await page.getByTestId('link-customers').click();
  await expect(page.getByTestId('customers-table')).toBeVisible();
  await page.getByTestId('link-sign-up').click();
  await expect(page.getByTestId('signup-form')).toBeVisible();
  await page.getByTestId('link-home').click();
  await expect(page.getByTestId('home-wrapper')).toBeVisible();
});

test('Users can submit their information', async ({ page }) => {
  await page.goto('/sign-up');
  await page.getByTestId('first-name-input').fill('Gabriel');
  await page.getByTestId('last-name-input').fill('Garro');
  await page.getByTestId('email-input').fill('test@test.com');
  await page.getByTestId('message-textbox').fill('This is a dummy message');
  await page.getByTestId('submit-button').click()
  await expect(page.getByTestId('success-message')).toBeVisible();
  await page.getByTestId('submit-another-response-button').click()
  await expect(page.getByTestId('success-message')).not.toBeVisible();
  await expect(page.getByTestId('first-name-input')).toHaveValue('')
  await expect(page.getByTestId('last-name-input')).toHaveValue('')
  await expect(page.getByTestId('email-input')).toHaveValue('')
  await expect(page.getByTestId('message-textbox')).toHaveValue('')
});

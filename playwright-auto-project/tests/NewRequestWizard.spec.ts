import { test, expect } from '@playwright/test';

test.describe('New Request Wizard', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');

    // Login
    await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');

    await page.getByRole('textbox', { name: 'Password' }).fill('password123');

    await page.getByRole('button', { name: 'Login', exact: true }).click();
  });

  test('Complete Basic Information and Location Details', async ({ page }) => {

    // Fill 1st page - Basic Information
    await page.getByRole('link', { name: 'New Request' }).click();

    await page.getByRole('textbox', { name: 'Request Title' }).fill('Test Request MV 09122026');

    await page.getByRole('textbox', { name: 'Description', exact: true }).fill('test request description test request description test request description test description');

    await page.getByTestId('cs-new-request-category').click();

    await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();

    await page.getByRole('radio', { name: 'High' }).check();

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();

    // Fill 2nd page - Location Details
    await page.getByRole('textbox', { name: 'Street Address' }).fill('My Test Street');

    await page.getByRole('textbox', { name: 'City' }).fill('TestCity');

    await page.getByRole('textbox', { name: 'Postal Code' }).fill('1001');

    await page.getByRole('textbox', { name: 'Location Description' }).fill('location description goes here');

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Contact Information', exact: true })).toBeVisible();
  });  

});
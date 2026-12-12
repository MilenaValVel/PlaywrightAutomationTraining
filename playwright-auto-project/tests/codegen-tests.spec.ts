import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('/');
  
  // Fill in the username and password fields
  await page.getByTestId('cs-login-email').getByRole('textbox').fill('john@example.com');
  await page.getByTestId('cs-login-password').getByRole('textbox').fill('password123');
  
  await page.getByTestId('cs-login-submit').click();

  await page.waitForLoadState('networkidle');
  
  await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();
  
  await page.getByRole('textbox', { name: 'Request Title' }).fill('Test Request MV 09122026');

  await page.getByRole('textbox', { name: 'Description' }).fill('test request description test request description test request description test description');
  
  await page.getByTestId('cs-new-request-category').click();

  await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
  
  await page.getByRole('radio', { name: 'High' }).check();
  
  await page.getByTestId('cs-new-request-wizard-next').click();

  await page.waitForLoadState('networkidle');
  
  await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();
});

/*codegen code
test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.getByTestId('cs-prefill-citizen').click();
  await page.getByTestId('cs-login-submit').click();
  await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();
  await page.getByRole('textbox', { name: 'Request Title' }).click();
  await page.getByRole('textbox', { name: 'Request Title' }).fill('Test Request MV 09122026');
  await page.getByRole('textbox', { name: 'Description' }).click();
  await page.getByRole('textbox', { name: 'Description' }).fill('test request dewxcription');
  await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
  await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
  await page.getByRole('radio', { name: 'High' }).check();
  await page.getByTestId('cs-new-request-wizard-next').click();
  await page.getByRole('textbox', { name: 'Description' }).click();
  await page.getByRole('textbox', { name: 'Description' }).fill('test request description');
  await page.getByRole('textbox', { name: 'Description' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Description' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Description' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Description' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Description' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Description' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Description' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Description' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Description' }).fill('test request description test request description test request description test description');
  await page.getByTestId('cs-new-request-wizard-next').click();
  await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();
});
*/


/*codegen code - step 2 wizard
  await page.getByRole('textbox', { name: 'Street Address' }).click();
  await page.getByRole('textbox', { name: 'Street Address' }).fill('My Test Street');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('TestCity');
  await page.getByRole('textbox', { name: 'Postal Code' }).click();
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1001');
  await page.getByRole('textbox', { name: 'Location Description' }).click();
  await page.getByRole('textbox', { name: 'Location Description' }).fill('location description goes here');
  await page.getByTestId('cs-new-request-wizard-next').click();
  await expect(page.getByTestId('cs-new-request-step-3').getByRole('heading', { name: 'Contact Information' })).toBeVisible();
  codegen code*/
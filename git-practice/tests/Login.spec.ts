import { test, expect } from '@playwright/test';

test('Login as Citizen', async ({ page }) => {
  await page.goto('/login');

  // Fill in the username and password fields
  await page.locator('input[type="email"]').fill('john@example.com');
  await page.locator('input[type="password"]').fill('password123');
  
  //Click the login button
  await page.locator('button[data-testid="cs-login-submit"]').click();
  
  // Click the Person icon in the header after successful login
  await page.locator('button[data-testid="cs-user-menu-button"]').click();

  // Verify the user name and role are visible in the user menu
  const userName = page.getByTestId('cs-user-menu').getByText('John Doe');
  const userRole = page.getByTestId('cs-user-menu').getByText('CITIZEN');
  await expect(userName).toBeVisible();
  await expect(userRole).toBeVisible();

  //await page.close();

});
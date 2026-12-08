import { test, expect } from '@playwright/test';

test('Login as Citizen', async ({ page }) => {
  await page.goto('/');

  // Fill in the username and password fields
  await page.getByTestId('cs-login-email').getByRole('textbox').fill('john@example.com');
  await page.getByTestId('cs-login-password').getByRole('textbox').fill('password123');
  
  //Click the login button
  await page.getByTestId('cs-login-submit').click();
  
  // Click the Person icon in the header after successful login
  await page.getByTestId("cs-user-menu-button").click();

  // Verify the user name and role are visible in the user menu
  const userName = page.getByTestId('cs-user-menu').getByText('John Doe');
  const userRole = page.getByTestId('cs-user-menu').getByText('CITIZEN');
  await expect(userName).toBeVisible();
  await expect(userRole).toBeVisible();

  //await page.close();

});

test('Invalid login shows an error', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  // Fill in the email and an incorrect password
  await page.getByTestId('cs-login-email').getByRole('textbox').fill('john@example.com');

  await page.getByTestId('cs-login-password').getByRole('textbox').fill('wrongpassword');

  // Click the login button
  await page.getByTestId('cs-login-submit').click();

  // Assert
  // Verify that the error message is visible
  const errorMessage = page.getByTestId('cs-login-error');

  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('Invalid email or password');
});
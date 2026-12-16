import { Page, expect } from '@playwright/test';

export async function loginAs(page: Page, role: 'Citizen' | 'Clerk'): Promise<void> {
  const email = role === 'Citizen' ? 'john@example.com' : 'mary.clerk@city.gov';
  const password = role === 'Citizen' ? 'password123' : 'password123';

  await page.goto('/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', {name: 'Login', exact:true }).click();

  await expect(page.getByRole('banner')).toBeVisible();
}

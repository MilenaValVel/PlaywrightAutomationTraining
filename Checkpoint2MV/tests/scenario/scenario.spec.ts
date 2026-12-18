import { test, expect } from '@playwright/test';
import { loginAs } from '../helpers/auth';
import { uniqueTitle, submitRequest } from '../helpers/requests';

// SCENARIO.md, step 2: write these tests. Replace each test.fixme with test and fill in the body.
// You may split them into several files (one per feature) and rename them; keep them in tests/scenario/.

test.describe('Login', () => {
  //Wrong password | Log in as the citizen with a wrong password: the error *Invalid email or password* is shown and the URL is still `/login`. 
  test('shows an error for a wrong password and stays on the login page', async ({ page }) => {

  await page.goto('/login');
  await page.getByLabel('Email').fill('john@example.com');
  await page.getByLabel('Password').fill('wrongpassword');
  
  await page.getByRole('button', { name: 'Login', exact: true }).click();

  await expect(page.getByText('Invalid email or password')).toBeVisible();
  await expect(page).toHaveURL('/login');
  });
  
});

test.describe('New request wizard', () => {
  //Title too short | On step 1 type a 4-character title and click **Next**: *Title must be at least 5 characters* is shown and the wizard is still on step 1. |
  test('shows validation when request title is too short', async ({ page }) => {

    await loginAs(page, 'Citizen');
    await page.getByRole('link', { name: 'New Request' }).click();

    //Arrange test data    

    const title: string = 'TstR';
    const description: string = 'test request description test request description test request description test description';
    const category: string = 'Roads & Infrastructure';
    const priority: string = 'High';
    

    //Act - Fill the New Request Wizard form

    // Fill 1st page - Basic Information - with too short title to trigger validation error

    await page.getByRole('textbox', { name: 'Request Title' }).fill(title);

    await page.getByRole('textbox', { name: 'Description', exact: true }).fill(description);

    await page.getByTestId('cs-new-request-category').click();

    await page.getByRole('option', { name: category }).click();

    await page.getByRole('radio', { name: priority }).check();

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByText('Title must be at least 5 characters', { exact: true })).toBeVisible();    

  });
});

test.describe('My Requests', () => {
  
  //Request in My Requests | Submit a request with a **unique** title, search for it in My Requests: exactly **one** row is shown and its status is *Submitted*. 
  test('shows a newly submitted request as Submitted', async ({ page }) => {

    await loginAs(page, 'Citizen');
    const title = uniqueTitle();
    await submitRequest(page, title);

    await page.getByRole('link', { name: 'My Requests' }).click();

    await page.getByRole('textbox', { name: 'Search' }).fill(title);

    const requestRow = page.getByRole('row', { name: /Submitted/ }).filter({ hasText: title });
    
    await expect(requestRow).toHaveCount(1);
    await expect(requestRow.getByRole('cell', { name: 'Submitted' })).toBeVisible();

  });

  //Request details | Open your request from My Requests with its **View Details** button: the details page shows its title. |
  test('opens the details of a request from the list', async ({ page }) => {
    
    await loginAs(page, 'Citizen');
    
    const title = uniqueTitle();
    
    await submitRequest(page, title);

    await page.getByRole('link', { name: 'My Requests' }).click();

    const requestRow = page.getByRole('row', { name: /Submitted/ }).filter({ hasText: title });
    
    await expect(requestRow).toHaveCount(1);

    await requestRow.getByRole('button', { name: 'View Details' }).click();

    await expect(page.getByRole('heading', { name: title })).toBeVisible();
  });
});

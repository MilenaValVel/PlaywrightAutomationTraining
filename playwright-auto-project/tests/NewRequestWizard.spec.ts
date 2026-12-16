import { test, expect } from '@playwright/test';
import { loginAs } from '../helpers/auth';
import path from 'path';

test.describe('New Request Wizard', () => {

  test.beforeEach(async ({ page }) => {
    await loginAs(page, 'Citizen');
    await page.getByRole('link', { name: 'New Request' }).click();

  });

  test('completes steps 1 to 5 with valid data', async ({ page }) => {

    //Arrange test data    

    const title: string = 'Test Request MV';
    const description: string = 'test request description test request description test request description test description';
    const category: string = 'Roads & Infrastructure';
    const priority: string = 'High';
    const streetAddress: string = 'My Test Street';
    const city: string = 'Sofia';
    const postalCode: string = '1000';
    const locationDescription: string = 'City Center';
    const contactMethod: string = 'EMAIL';
    const email: string = 'test@email.com';
    const phone: string = '11223344';
    const severity: string = '5';
    const isRecurring: boolean = false;
    const hasPermits: boolean = false;
    const isEmergency: boolean = false;
    const uploadFile: string = path.join(__dirname, '../test-data', 'photo.png');
    const requestDate: string = new Date().toLocaleDateString('en-US');

    //Act - Fill the New Request Wizard form

    // Fill 1st page - Basic Information

    await page.getByRole('textbox', { name: 'Request Title' }).fill(title);

    await page.getByRole('textbox', { name: 'Description', exact: true }).fill(description);

    await page.getByTestId('cs-new-request-category').click();

    await page.getByRole('option', { name: category }).click();

    await page.getByRole('radio', { name: priority }).check();

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();

    // Fill 2nd page - Location Details
    await page.getByRole('textbox', { name: 'Street Address' }).fill(streetAddress);

    await page.getByRole('textbox', { name: 'City' }).fill(city);

    await page.getByRole('textbox', { name: 'Postal Code' }).fill(postalCode);

    await page.getByRole('textbox', { name: 'Location Description' }).fill(locationDescription);

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Contact Information', exact: true })).toBeVisible();

    // Fill 3rd page - Contact Information

    await page.getByRole('textbox', { name: 'Email' }).fill(email);

    await page.getByRole('textbox', { name: 'Phone' }).fill(phone);

    await page.getByTestId('cs-new-request-wizard-next').click();

    await expect(page.getByTestId('cs-new-request-step-4').getByRole('heading', { name: 'Additional Details' })).toBeVisible();

    // Fill 4th page - Additional Details
    await page.getByTestId('cs-new-request-image-upload').setInputFiles(uploadFile);

    await page.getByRole('checkbox', { name: 'Agree to terms and conditions' }).check();

    await page.getByTestId('cs-new-request-wizard-next').click();

    await expect(page.getByRole('heading', { name: 'Review Your Request' })).toBeVisible();

    // Verify 5th page - Review Your Request
    await expect(page.getByText(`Request Title: ${title}`)).toBeVisible();
    await expect(page.getByText(`Category: ${category}`)).toBeVisible();
    await expect(page.getByText(`Priority: ${priority}`)).toBeVisible();
    await expect(page.getByText(`Is this an emergency?: ${isEmergency ? 'Yes' : 'No'}`)).toBeVisible();
    await expect(page.getByText(`Date of Request: ${requestDate}`)).toBeVisible();
    await expect(page.getByText(`Address: ${streetAddress}`)).toBeVisible();
    await expect(page.getByText(`City: ${city}`)).toBeVisible();
    await expect(page.getByText(`Postal Code: ${postalCode}`)).toBeVisible();
    await expect(page.getByText(`Location Description: ${locationDescription}`)).toBeVisible();
    await expect(page.getByText(`Preferred Contact Method: ${contactMethod}`)).toBeVisible();
    await expect(page.getByText(`Email: ${email}`)).toBeVisible();
    await expect(page.getByText(`Phone: ${phone}`)).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^✓ photo\.png/ }).first()).toBeVisible();

    // Submit Request and verify that it is created successfully

    const requestsResponsePromise = page.waitForResponse(response =>
      response.url().includes('/requests') && response.request().method() === 'POST');

    await page.getByTestId('cs-new-request-wizard-submit').click();

    //Assertions
    // Verify request was Success - Your service request has been submitted successfully! Redirecting...
    await expect(page.getByRole('cell', { name: `${title}` }).first()).toBeVisible();

    const requestsResponse = await requestsResponsePromise;
    expect(requestsResponse.ok()).toBeTruthy();

  });

  test('shows validation when description is empty', async ({ page }) => {

    //Arrange test data    

    const title: string = 'Test Request MV';
    const category: string = 'Roads & Infrastructure';
    const priority: string = 'High';
    

    //Act - Fill the New Request Wizard form

    // Fill 1st page - Basic Information - with empty description to trigger validation error

    await page.getByRole('textbox', { name: 'Request Title' }).fill(title);

    await page.getByRole('textbox', { name: 'Description', exact: true }).fill('');

    await page.getByTestId('cs-new-request-category').click();

    await page.getByRole('option', { name: category }).click();

    await page.getByRole('radio', { name: priority }).check();

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByText('Description must be at least 30 characters', { exact: true })).toBeVisible();    

  });

  test('shows validation when request title is too short', async ({ page }) => {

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

  test('shows validation for invalid file type', async ({ page }) => {

    //Arrange test data    

    const title: string = 'Test Request MV';
    const description: string = 'test request description test request description test request description test description';
    const category: string = 'Roads & Infrastructure';
    const priority: string = 'High';
    const streetAddress: string = 'My Test Street';
    const city: string = 'Sofia';
    const postalCode: string = '1000';
    const locationDescription: string = 'City Center';
    const contactMethod: string = 'EMAIL';
    const email: string = 'test@email.com';
    const phone: string = '11223344';
    const uploadInvalidFile: string = path.join(__dirname, '../test-data', 'file.txt');
    const requestDate: string = new Date().toLocaleDateString('en-US');

    //Act - Fill the New Request Wizard form

    // Fill 1st page - Basic Information

    await page.getByRole('textbox', { name: 'Request Title' }).fill(title);

    await page.getByRole('textbox', { name: 'Description', exact: true }).fill(description);

    await page.getByTestId('cs-new-request-category').click();

    await page.getByRole('option', { name: category }).click();

    await page.getByRole('radio', { name: priority }).check();

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();

    // Fill 2nd page - Location Details
    await page.getByRole('textbox', { name: 'Street Address' }).fill(streetAddress);

    await page.getByRole('textbox', { name: 'City' }).fill(city);

    await page.getByRole('textbox', { name: 'Postal Code' }).fill(postalCode);

    await page.getByRole('textbox', { name: 'Location Description' }).fill(locationDescription);

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Contact Information', exact: true })).toBeVisible();

    // Fill 3rd page - Contact Information

    await page.getByRole('textbox', { name: 'Email' }).fill(email);

    await page.getByRole('textbox', { name: 'Phone' }).fill(phone);

    await page.getByTestId('cs-new-request-wizard-next').click();

    await expect(page.getByTestId('cs-new-request-step-4').getByRole('heading', { name: 'Additional Details' })).toBeVisible();

    // Fill 4th page - Additional Details
    await page.getByTestId('cs-new-request-image-upload').setInputFiles(uploadInvalidFile);

    await expect(page.getByText('Please upload an image file (JPG, PNG, GIF)', { exact: true })).toBeVisible();    

  });

});
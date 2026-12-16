import { type Page, test, expect } from '@playwright/test';
import path from 'path';

/**
 * A title no other test (or earlier run) has used, so tests never find each other's data.
 * Example: uniqueTitle('Broken street light') -> "Broken street light mj3k2x1a-0"
 */
export function uniqueTitle(prefix = 'Test request'): string {
  return `${prefix} ${Date.now().toString(36)}-${test.info().workerIndex}`;
}

/**
 * TODO (SCENARIO.md, step 1): submit a valid service request through the New Request wizard.
 * The citizen must already be logged in. When the function returns, the request is saved.
 *
 * Hints:
 * - Open the wizard with the "New Request" link in the header. It has 5 steps; "Next" moves on, the last step has "Submit Request".
 * - Description: at least 30 characters, or the portal refuses to submit.
 * - Category is a Material UI select: click the combobox, then the option (as in session 16).
 * - Step 4 needs the "I agree to the terms and conditions" checkbox.
 * - "Saved" means you SEE it: the success message, then the redirect to /citizen/requests.
 */
export async function submitRequest(page: Page, title: string): Promise<void> {
  
  await page.getByRole('link', { name: 'New Request' }).click();
  
  //Arrange test data    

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

    // Submit Request and verify that it is created successfully

    const requestsResponsePromise = page.waitForResponse(response =>
      response.url().includes('/requests') && response.request().method() === 'POST');

    await page.getByTestId('cs-new-request-wizard-submit').click();

    //Assertions
    // Verify request was Success - Your service request has been submitted successfully! Redirecting...
    await expect(page.getByRole('cell', { name: `${title}` }).first()).toBeVisible();

    const requestsResponse = await requestsResponsePromise;
    expect(requestsResponse.ok()).toBeTruthy();

  };


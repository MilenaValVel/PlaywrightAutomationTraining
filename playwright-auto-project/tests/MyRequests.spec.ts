import { test, expect } from '@playwright/test';

test.describe('My Requests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');

    // Login
    await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');

    await page.getByRole('textbox', { name: 'Password' }).fill('password123');

    await page.getByRole('button', { name: 'Login', exact: true }).click();
  });

  test('Filter My Requests by status', async ({ page }) => {

  await page.getByRole('link', { name: 'My Requests' }).click();

  const statuses = ['Submitted', 'Triaged', 'In Progress', 'Waiting on Citizen', 'Resolved', 'Closed', 'Rejected'];

  const requestStatuses = page.getByTestId(/^cs-requests-status-(?!filter$).+/).filter({ visible: true });

  const emptyState = page.getByText('No data available', {exact: true});

  for (const status of statuses) {

    // Select status
    await page.getByTestId('cs-requests-status-filter').click();

    await page.getByRole('option', {name: status, exact: true}).click();

    // Wait for matching results or empty state
    await expect.poll(async () => {
      const texts = await requestStatuses.allTextContents();

      if (texts.length === 0) {
        return await emptyState.isVisible();
      }

      return texts.every(text => text.trim() === status);
    }).toBe(true);

    // Handle statuses without requests
    if (await emptyState.isVisible()) {
      console.log(`No requests found with status "${status}".`);
      continue;
    }

    // Verify every visible request
    const count = await requestStatuses.count();

    for (let i = 0; i < count; i++) {
      await expect(requestStatuses.nth(i)).toHaveText(status);
    }

    console.log(`Successfully verified ${count} requests with status "${status}".`);
  }
});
});
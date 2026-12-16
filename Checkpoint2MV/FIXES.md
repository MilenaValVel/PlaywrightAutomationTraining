# Fixes · Checkpoint 2

Fill in one section per broken test. Two or three sentences each are enough.

## Broken test 1 · `tests/broken/login-header.spec.ts`

**What I saw (the error):**
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Login' }) resolved to 6 elements:

**Root cause (why it failed):**
There are 6 elements corresponding to the used locator

**Fix (what I changed and why this is the right fix):**
Added exact: true

## Broken test 2 · `tests/broken/my-requests.spec.ts`

**What I saw (the error):**

Error1:

Error: expect(locator).toBeVisible() failed

    Locator: getByText('Your service request has been submitted successfully!')
    Expected: visible
    Error: strict mode violation: getByText('Your service request has been submitted successfully!') resolved to 2 elements:
        1) <div class="MuiAlert-message css-1xsto0d">Your service request has been submitted successfu…</div> aka getByTestId('cs-form-submit-success').getByText('Your service request has been')
        2) <div class="MuiAlert-message css-1xsto0d">Your service request has been submitted successfu…</div> aka getByTestId('cs-submit-success').getByText('Your service request has been')

    Call log:
      - Expect "toBeVisible" getByText('Your service request has been submitted successfully!') with timeout 5000ms
      - waiting for getByText('Your service request has been submitted successfully!')


Error2:
Error: locator.fill: value: expected string, got undefined

      47 |   await page.goto('/citizen/requests');
      48 |
    > 49 |   await page.getByPlaceholder('Search requests').fill(createdTitle);

**Root cause (why it failed):**

The two tests were not independent - they had a global unique title variable, the first test initialized it, the second test wanted to use the variable from the first one.


**Fix (what I changed and why this is the right fix):**

Reworked the tests to be independent, used submitRequest helper function in both tests - so that each test created its own request with unique title

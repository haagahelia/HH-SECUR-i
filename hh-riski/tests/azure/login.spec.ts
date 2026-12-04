
import { test, expect } from '@playwright/test';

// Read the test password from the environment variables
const passwordFromEnv = process.env.TEST_PASSWORD;

// Stop the tests if the test password is missing from the .env file
if (!passwordFromEnv) {
  throw new Error('TEST_PASSWORD puuttuu .env-tiedostosta');
}

// Test that the Azure login page displays the username and password fields
test('Azure login page displays username and password fields', async ({ page }) => {
  // Navigate to the login page
  await page.goto('/');

  // Verify that the username field is visible
  await expect(
    page.getByRole('textbox', { name: 'Käyttäjänimi' })
  ).toBeVisible();

  // Verify that the password field is visible
  await expect(
    page.getByRole('textbox', { name: 'Salasana' })
  ).toBeVisible();
});

// Test that an Azure user can enter a username and password
test('Azure user can enter username and password', async ({ page }) => {
  // Navigate to the login page
  await page.goto('/');

  // Locate the username and password fields
  const username = page.getByRole('textbox', { name: 'Käyttäjänimi' });
  const password = page.getByRole('textbox', { name: 'Salasana' });

  // Enter the test username and password
  await username.fill('testuser');
  await password.fill(passwordFromEnv);

  // Verify that both fields contain the expected values
  await expect(username).toHaveValue('testuser');
  await expect(password).toHaveValue(passwordFromEnv);
});

// Test that an Azure user cannot submit an empty login form
test('Azure user cannot submit empty login form', async ({ page }) => {
  // Navigate to the login page
  await page.goto('/');

  // Locate the username and password fields
  const username = page.getByRole('textbox', { name: 'Käyttäjänimi' });
  const password = page.getByRole('textbox', { name: 'Salasana' });

  // Try to submit the login form without entering any values
  await page.getByRole('button', { name: 'Kirjaudu sisään' }).click();

  // Verify that both fields are required
  await expect(username).toHaveAttribute('required', '');
  await expect(password).toHaveAttribute('required', '');
});

// Test that an Azure user receives an error message after an invalid login
test('Azure invalid login shows error message', async ({ page }) => {
  // Navigate to the login page
  await page.goto('/');

  // Enter invalid login credentials
  await page.getByRole('textbox', { name: 'Käyttäjänimi' }).fill('invaliduser');
  await page.getByRole('textbox', { name: 'Salasana' }).fill('wrongpassword');

  // Submit the login form
  await page.getByRole('button', { name: 'Kirjaudu sisään' }).click();

  // Verify that the error message is displayed
  await expect(
    page.getByText('Virheellinen käyttäjänimi tai salasana.')
  ).toBeVisible();
});

// Test that an Azure user can show and hide the password
test('Azure user can show and hide password', async ({ page }) => {
  // Navigate to the login page
  await page.goto('/');

  // Locate the password field
  const password = page.getByRole('textbox', { name: 'Salasana' });

  // Enter the test password
  await password.fill(passwordFromEnv);

  // Click the show password button
  await page.getByRole('button', { name: 'Show password' }).click();

  // Verify that the password is displayed as plain text
  await expect(password).toHaveAttribute('type', 'text');

  // Click the hide password button
  await page.getByRole('button', { name: 'Hide password' }).click();

  // Verify that the password is hidden again
  await expect(password).toHaveAttribute('type', 'password');
});


import { test, expect } from '@playwright/test';

// Read the test password from the environment variables
const passwordFromEnv = process.env.TEST_PASSWORD;

// Stop the tests if the test password is missing from the .env file
if (!passwordFromEnv) {
  throw new Error('TEST_PASSWORD puuttuu .env-tiedostosta');
}

// Test that the login page displays the username and password fields
test('login page displays username and password fields', async ({ page }) => {
  // Navigate to the frontend login page
  await page.goto('https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/');

  // Verify that the username field is visible
  await expect(
    page.getByRole('textbox', { name: 'Käyttäjänimi' })
  ).toBeVisible();

  // Verify that the password field is visible
  await expect(
    page.getByRole('textbox', { name: 'Salasana' })
  ).toBeVisible();
});

// Test that the user can enter a username and password
test('user can enter username and password', async ({ page }) => {
  // Navigate to the frontend login page
  await page.goto(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );

  // Select the username field and enter a test username
  await page.getByRole('textbox', { name: 'Käyttäjänimi' }).click();
  await page.getByRole('textbox', { name: 'Käyttäjänimi' }).fill('testuser');

  // Select the password field and enter a test password
  await page.getByRole('textbox', { name: 'Salasana' }).click();
  await page.getByRole('textbox', { name: 'Salasana' }).fill('testpasword');

  // Verify that the username was entered correctly
  await expect(
    page.getByRole('textbox', { name: 'Käyttäjänimi' })
  ).toHaveValue('testuser');

  // Verify that the password was entered correctly
  await expect(
    page.getByRole('textbox', { name: 'Salasana' })
  ).toHaveValue('testpasword');
});

// Test that the user can log in
test('user can log in', async ({ page }) => {
  // Navigate to the frontend login page
  await page.goto(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );

  // Enter the username and password
  await page.getByRole('textbox', { name: 'Käyttäjänimi' }).fill('username');
  await page.getByRole('textbox', { name: 'Salasana' }).fill('password');

  // Verify that the username and password fields contain the entered values
  await expect(
    page.getByRole('textbox', { name: 'Käyttäjänimi' })
  ).toHaveValue('username');

  await expect(
    page.getByRole('textbox', { name: 'Salasana' })
  ).toHaveValue('password');

  // Click the login button
  await page.getByRole('button', { name: 'Kirjaudu' }).click();

  // Verify that the page URL changes after the login attempt
  await expect(page).not.toHaveURL(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );
});

// Test that a successful login displays the user page
test('successful login displays user page', async ({ page }) => {
  // Navigate to the frontend login page
  await page.goto(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );

  // Enter the test username and password from the environment variables
  await page.getByRole('textbox', { name: 'Käyttäjänimi' }).fill('pekka13');

  await page.getByRole('textbox', { name: 'Salasana' }).fill(passwordFromEnv);

  // Click the login button
  await page.getByRole('button', { name: 'Kirjaudu' }).click();

  // Verify that the user heading is visible
  await expect(
    page.getByRole('heading', { name: 'Käyttäjä' })
  ).toBeVisible();

  // Verify that the logged-in username is displayed
  await expect(
    page.getByRole('heading', { name: 'pekka13' })
  ).toBeVisible();

  // Verify that the logout button is visible in the user section
  await expect(
    page
      .getByRole('region', { name: 'Käyttäjä' })
      .getByRole('button', { name: 'Kirjaudu ulos' })
  ).toBeVisible();
});

// Test that the user can show and hide the password
test('user can show and hide password', async ({ page }) => {
  // Navigate to the frontend login page
  await page.goto(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );

  // Locate the password field and enter a test password
  const password = page.getByRole('textbox', { name: 'Salasana' });

  await password.fill('testpassword');

  // Click the show password button
  await page.getByRole('button', { name: 'Show password' }).click();

  // Verify that the password is displayed as plain text
  await expect(password).toHaveAttribute('type', 'text');

  // Click the hide password button
  await page.getByRole('button', { name: 'Hide password' }).click();

  // Verify that the password is hidden again
  await expect(password).toHaveAttribute('type', 'password');
});

// Test that the user cannot submit an empty login form
test('user cannot submit empty login form', async ({ page }) => {
  // Navigate to the frontend login page
  await page.goto(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );

  // Locate the username and password fields
  const username = page.getByRole('textbox', { name: 'Käyttäjänimi' });
  const password = page.getByRole('textbox', { name: 'Salasana' });

  // Try to submit the login form without entering any values
  await page.getByRole('button', { name: 'Kirjaudu sisään' }).click();

  // Verify that both fields are required
  await expect(username).toHaveAttribute('required', '');
  await expect(password).toHaveAttribute('required', '');
});

// Test that an invalid login displays an error message
test('invalid login shows error message', async ({ page }) => {
  // Navigate to the frontend login page
  await page.goto(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );

  // Enter invalid login credentials
  await page.getByRole('textbox', { name: 'Käyttäjänimi' }).fill('user');
  await page.getByRole('textbox', { name: 'Salasana' }).fill('password');

  // Submit the login form
  await page.getByRole('button', { name: 'Kirjaudu sisään' }).click();

  // Verify that the error message is displayed
  await expect(
    page.getByText('Virheellinen käyttäjänimi tai salasana.')
  ).toBeVisible();
});

// Test that the user can change the application language
test('user can change the language', async ({ page }) => {
  // Navigate to the frontend login page
  await page.goto(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );

  // Change from Finnish to English
  await page.getByRole('button', { name: 'FI' }).click();

  // Verify that the English login heading and fields are visible
  await expect(
    page.getByRole('heading', { name: 'Sign in' })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', { name: 'Username' })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', { name: 'Password' })
  ).toBeVisible();

  // Change back to Finnish
  await page.getByRole('button', { name: 'EN' }).click();

  // Verify that the Finnish login heading and fields are visible
  await expect(
    page.getByRole('heading', { name: 'Kirjaudu sisään' })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', { name: 'Käyttäjänimi' })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', { name: 'Salasana' })
  ).toBeVisible();
});

// Test that the application displays an error when the login service is unavailable
test('shows error when login service is unavailable', async ({ page }) => {
  // Intercept the login request and simulate a server error
  await page.route(
    'https://hh-secur-be-git-main-hh-secur-i-backend.2.rahtiapp.fi/login',
    async route => {
      // Return a simulated HTTP 500 error response
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Internal Server Error'
        })
      });
    }
  );

  // Navigate to the frontend login page
  await page.goto(
    'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/'
  );

  // Enter login credentials
  await page.getByRole('textbox', { name: 'Käyttäjänimi' }).fill('username');
  await page.getByRole('textbox', { name: 'Salasana' }).fill('password');

  // Submit the login form
  await page.getByRole('button', { name: 'Kirjaudu sisään' }).click();

  // Verify that an error alert is displayed
  await expect(page.getByRole('alert')).toBeVisible();
});

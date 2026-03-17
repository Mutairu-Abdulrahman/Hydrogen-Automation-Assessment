import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../../pages/LoginPage';

// ─── Background ──────────────────────────────────────────────────────────────

Given('I am on the login page', () => {
    LoginPage.visit();
    LoginPage.assertPageLoaded();
});

// ─── When Steps ──────────────────────────────────────────────────────────────

When('I enter email {string} and password {string}', (email, password) => {
    LoginPage.enterEmail(email);
    LoginPage.enterPassword(password);
});

When('I leave the email and password fields empty', () => {
    LoginPage.clearEmail();
    LoginPage.clearPassword();
});

When('I enter only the email {string}', (email) => {
    LoginPage.enterEmail(email);
    LoginPage.clearPassword();
});

When('I enter only the password {string}', (password) => {
    LoginPage.clearEmail();
    LoginPage.enterPassword(password);
});

When('I click the Login button', () => {
    LoginPage.clickLogin();
});

// ─── Then Steps ──────────────────────────────────────────────────────────────

Then('I should be redirected to the dashboard', () => {
    LoginPage.assertRedirectedToDashboard();
});

Then('the dashboard should display the user navigation', () => {
    LoginPage.assertDashboardNavVisible();
});

Then('I should see an error message', () => {
    LoginPage.assertErrorMessageVisible();
});

Then('I should remain on the login page', () => {
    LoginPage.assertStaysOnLoginPage();
});

Then('the email field should show a validation error', () => {
    LoginPage.assertEmailFieldInvalid();
});

Then('the password field should show a validation error', () => {
    LoginPage.assertPasswordFieldInvalid();
});

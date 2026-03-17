class LoginPage {
    // ─── Selectors ───────────────────────────────────────────────────────────

    get emailInput()    { return cy.get('input[name="emailAddress"]'); }
    get passwordInput() { return cy.get('input[name="new-password"]'); }
    get loginButton()   { return cy.contains('button', 'Login'); }
    get errorAlert()    { return cy.get('[role="alert"], .toast, [class*="toast"], [class*="error"], [class*="alert"]'); }

    // ─── Actions ─────────────────────────────────────────────────────────────

    visit() {
        cy.visit('/');
    }

    enterEmail(email) {
        this.emailInput.clear().type(email);
    }

    enterPassword(password) {
        this.passwordInput.clear().type(password);
    }

    clearEmail() {
        this.emailInput.clear();
    }

    clearPassword() {
        this.passwordInput.clear();
    }

    clickLogin() {
        this.loginButton.click();
    }

    login(email, password) {
        this.enterEmail(email);
        this.enterPassword(password);
        this.clickLogin();
    }

    // ─── Assertions ──────────────────────────────────────────────────────────

    assertPageLoaded() {
        cy.url().should('include', 'dashboard.hydrogenpay.com');
        this.emailInput.should('be.visible');
        this.passwordInput.should('be.visible');
        this.loginButton.should('be.visible');
    }

    assertStaysOnLoginPage() {
        cy.url().should('satisfy', (url) => {
            return url === Cypress.config('baseUrl') ||
                   url === `${Cypress.config('baseUrl')}login` ||
                   url.endsWith('/');
        });
        this.emailInput.should('exist');
        this.passwordInput.should('exist');
        this.loginButton.should('exist');
    }

    assertErrorMessageVisible() {
        cy.get('body').then(($body) => {
            const hasAlert     = $body.find('[role="alert"]').length > 0;
            const hasToast     = $body.find('.toast, [class*="toast"], [class*="error"], [class*="alert"]').length > 0;
            expect(hasAlert || hasToast, 'An error message should be visible').to.be.true;
        });
    }

    assertEmailFieldInvalid() {
        this.emailInput.then(($input) => {
            const nativeInvalid = !$input[0].validity.valid;
            const customError   = Cypress.$('[class*="error"], [class*="invalid"], [class*="validation"]').length > 0;
            expect(nativeInvalid || customError, 'Email field should show a validation error').to.be.true;
        });
    }

    assertPasswordFieldInvalid() {
        this.passwordInput.then(($input) => {
            const nativeInvalid = !$input[0].validity.valid;
            const customError   = Cypress.$('[class*="error"], [class*="invalid"], [class*="validation"]').length > 0;
            expect(nativeInvalid || customError, 'Password field should show a validation error').to.be.true;
        });
    }

    assertRedirectedToDashboard() {
        cy.url().should('not.eq', Cypress.config('baseUrl'));
        cy.url().should('not.include', '/login');
    }

    assertDashboardNavVisible() {
        cy.get('nav').should('exist').and('be.visible');
    }
}

export default new LoginPage();

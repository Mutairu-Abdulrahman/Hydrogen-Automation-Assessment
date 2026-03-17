Feature: Login

    Background:
        Given I am on the login page

    # =====================
    # Positive Scenario
    # =====================

    Scenario: Successful login with valid credentials
        When I enter email "valid@email.com" and password "ValidPassword123"
        And I click the Login button
        Then I should be redirected to the dashboard
        And the dashboard should display the user navigation

    # =====================
    # Negative Scenarios
    # =====================

    Scenario: Login with invalid email and invalid password
        When I enter email "invalid-email" and password "wrongpassword"
        And I click the Login button
        Then I should see an error message
        And I should remain on the login page

    Scenario: Login with valid email and wrong password
        When I enter email "valid@email.com" and password "WrongPassword!"
        And I click the Login button
        Then I should see an error message
        And I should remain on the login page

    Scenario: Login with empty email and empty password
        When I leave the email and password fields empty
        And I click the Login button
        Then the email field should show a validation error
        And the password field should show a validation error
        And I should remain on the login page

    Scenario: Login with valid email and empty password
        When I enter only the email "valid@email.com"
        And I click the Login button
        Then the password field should show a validation error
        And I should remain on the login page

    Scenario: Login with empty email and a password
        When I enter only the password "SomePassword123"
        And I click the Login button
        Then the email field should show a validation error
        And I should remain on the login page

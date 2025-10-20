Feature: User Login Authentication
  As a registered user
  I want to be able to log in to the application
  So that I can access my personal account

  Background:
    Given I am on the login page

  @positive @smoke
  Scenario: Successful login with valid credentials
    When I enter valid username "student"
    And I enter valid password "Password123"
    And I click the submit button
    Then I should be redirected to the success page
    And I should see a welcome message containing "Congratulations" or "successfully logged in"
    And I should see the logout button

  @negative
  Scenario: Login attempt with invalid username
    When I enter invalid username "incorrectUser"
    And I enter valid password "Password123"
    And I click the submit button
    Then I should see an error message
    And the error message should say "Your username is invalid!"

  @negative
  Scenario: Login attempt with invalid password
    When I enter valid username "student"
    And I enter invalid password "WrongPass123"
    And I click the submit button
    Then I should see an error message
    And the error message should say "Your password is invalid!"
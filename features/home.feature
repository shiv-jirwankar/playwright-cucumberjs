Feature: Home page of 'the-internet' app

  Scenario: Validate user has arrived on the home page successfully
    Given User navigates to the home page of The Internet app
    Then page title is 'The Internet'

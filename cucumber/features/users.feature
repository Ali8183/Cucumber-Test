Feature: Users API
  As an API consumer
  I want to manage users
  So that I can create, list, and delete users

  Scenario: Create a new user
    Given I make a POST request to "/users" with:
      """
      {
        "user": {
          "name": "Test User",
          "email": "test@example.com"
        }
      }
      """
    Then the response status should be "201"
    And the response should contain a user with name "Test User"
    And the response should contain a user with email "test@example.com"

  Scenario: List all users
    Given there are 2 users in the system
    When I make a GET request to "/users"
    Then the response status should be "200"
    And the response should contain 2 users

  Scenario: Delete a user
    Given there is a user with name "Delete Me" and email "delete@example.com"
    When I make a DELETE request to "/users/:id" for that user
    Then the response status should be "204"
    And the user should be deleted

  Scenario: Create user with invalid data
    Given I make a POST request to "/users" with:
      """
      {
        "user": {
          "name": "",
          "email": "invalid-email"
        }
      }
      """
    Then the response status should be "422"



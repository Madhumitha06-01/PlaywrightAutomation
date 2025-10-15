Feature: Ecommerce Feature

  Scenario: Placing an order and checking unauthorized order access
    Given I login into the application using "madu02@gmail.com" and "Madumitha@123"
    When I try to view another user's order
    Then I should see the message "You are not authorize to view this order"

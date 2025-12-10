Feature: Pub Selection
  As a customer
  I want be able to browse all pubs and select a pub

  Scenario: User browses all pubs and selects a pub
    Given I navigate to the Wetherspoon web app
    When I accept the terms and conditions
    And I choose to browse all pubs
    And I select "The Beaten Docket" pub
    Then Pub Details page is displayed
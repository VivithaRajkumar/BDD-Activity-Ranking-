Feature: UK Weather-Based Activity Ranking

  @TC001 @ui @citysearch @sanity @high @happypath
  Scenario: User enters a valid UK city and views 7-day activity rankings
    Given the user navigates to the application
    When the user enters "London" in the search field
    And selects "London, UK" from the suggestions
    Then the UI should display ranked activities for 7 days
    And each activity should include Date, Activity, Rank (1–10), and Weather-based reasoning

    @TC004 @ui @citysearch @regression @high @happypath
  Scenario Outline: User enters valid UK towns with special characters
    When the user enters "<validTown>"
    Then the suggestions should correctly match the valid UK town name
    And results should be displayed on the UI if selected

    Examples:
      | validTown    |
      | St. Ives     |
      | Leigh-on-Sea |
      | King’s Lynn  |
Feature: UK Weather-Based Activity Ranking
  @TC001 @ui @citysearch @sanity @high @happypath
  Scenario: User enters a valid UK city and views 7-day activity rankings
    Given the user navigates to the application
    When the user enters "London" in the search field
    And selects "London, UK" from the suggestions
    Then the UI should display ranked activities for 7 days
    And each activity should include Date, Activity, Rank (1–10), and Weather-based reasoning
    And the order of ranking should match the API response

  @TC002 @ui @citysearch @sanity @medium @happypath
  Scenario: User types partial input and sees matching UK suggestions
    When the user types "Cam" in the search field
    Then suggestions should include "Cambridge, UK" and "Campbeltown, UK"
    And suggestions should update dynamically with each keystroke
    And the user should be able to select a suggestion to trigger rankings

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

  @TC013 @ui @ranking @regression @medium @happypath
  Scenario Outline: Activities are ranked correctly for cold UK towns
    When the user searches for "<coldTown>"
    Then skiing should be ranked among the top activities
    And surfing should be ranked low
    And rankings should be justified by weather data

    Examples:
      | coldTown     |
      | Fort William |
      | Aviemore     |

  @TC003 @ui @citysearch @regression @medium @EdgeCase
  Scenario Outline: User enters a non-UK city
    When the user enters "<foreignCity>"
    Then no suggestions are shown
    And a message is displayed: "Only UK cities and towns are supported."

    Examples:
      | foreignCity |
      | Paris       |
      | Berlin      |
      | New York    |

  @TC009 @api @citysearch @regression @medium @ErrorHandling
  Scenario Outline: User enters a misspelled UK city
    When the user types "<misspelledCity>"
    Then no suggestions should be shown
    And the UI optionally displays: "Did you mean...?"
    And the suggestions or fallback should appear within 300 milliseconds

    Examples:
      | misspelledCity |
      | Londn          |
      | Cambrdge       |

  @TC015 @api @errorcodes @regression @medium @ErrorHandling
  Scenario Outline: API rejects unsupported or malformed input
    When the user enters "<invalidInput>"
    Then the API should return 400 or 422 status
    And an error message should be displayed: "Unsupported location: Only UK cities allowed. Please check the City or Town name and try again"

    Examples:
      | invalidInput |
      | Tokyo        |
      |    123London |
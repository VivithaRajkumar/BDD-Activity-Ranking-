import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import selectors from "../pomselectors/selectors";

const selectors = new selectors();

Given("the user navigates to the application", () => {
  selectors.visit();
});

When("the user enters {string} in the search field", (city) => {
  selectors.enterCity(city);
});

When("selects {string} from the suggestions", (suggestion) => {
  selectors.selectSuggestion(suggestion);
});

Then("the UI should display ranked activities for 7 days", () => {
  selectors.verifySevenDayActivities();
});

Then("each activity should include Date, Activity, Rank (1–10), and Weather-based reasoning", () => {
  selectors.verifyEachActivityDetails();
});

When("the user enters {string}", (town) => {
  selectors.enterCity(town);
});

Then("the suggestions should correctly match the valid UK town name", () => {
  selectors.verifySuggestionsVisible();
});

Then("results should be displayed on the UI if selected", () => {
  selectors.selectFirstSuggestion();
  selectors.verifyActivityResultsExist();
});

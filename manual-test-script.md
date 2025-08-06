# Manual Test Script

**Feature Title:** Activity Ranking API – UK Weather-Based Recommendations  
**Test Objective:** Validate UK-only city search with 7-day activity suggestions based on weather data, including UI behavior and API data integrity.

---

## Preconditions

- Application is deployed to test environment and accessible
- Internet connection is stable
- Autocomplete dataset contains only UK cities/towns
- Latest code changes of Open-Meteo API are integrated and functional
- UI is pointing to test endpoint of Open-Meteo API
- No third-party service disruptions

---

## UI Test Cases

### TC001 — Valid UK City Input

**Priority:** High

**Steps:**

1. Navigate to the application
2. Enter `London` in the search field
3. Select `London, UK` from suggestions
4. Verify UI shows activity ranking

**Expected Results:**

- Autocomplete lists `London, UK`
- On selection, ranked activities display for 7 days
- UI displays:
  - Date
  - Activity
  - Rank (1–10)
  - Weather-based reasoning

---

### TC002 — Autocomplete and Suggestions with Partial UK Input

**Priority:** Medium

**Steps:**

1. Type `Cam` or `ca` in the search field
2. Observe autocomplete behavior
3. Observe suggestions behavior
4. Simulate behavior when the city list source is unavailable by disconnecting the network or using mock data to mimic an unavailable source

**Expected Results:**

- Suggestions include `Cambridge, UK`, `Campbeltown, UK`
- Suggestions update dynamically with each keystroke
- No duplicate city entries in suggestions
- Autocomplete suggestions or fallback displayed within 300 milliseconds
- Autocomplete responses are expected within 200–500 milliseconds for good user experience
- Selecting an item auto-fills input and triggers ranking
- Returns errors when the city list source is unavailable

---

### TC003 — Invalid or Non-UK City

**Priority:** High

**Steps:**

1. Enter `Paris`, `Berlin`, or `New York`
2. Submit input

**Expected Results:**

- No suggestions shown
- Message: `Only UK cities and towns are supported.`
- Input is cleared or stays for correction

---

### TC004 — UK Towns with Special Characters

**Priority:** High

**Steps:**

1. Search for the following:
   - `Lond0n` — contains numeric `0` instead of letter `o`
   - `Manch3ster!` — contains number and special character
   - `@Bristol` — starts with a special character
   - *(Empty string or whitespace only)*
   - `King’s Lynn` — contains apostrophe
   - `St. Ives` — contains short forms
   - `Leigh-on-Sea` — hyphens to be handled
   - `Southend-on-Sea` — hyphens to be handled
   - `Llanfair­pwllgwyngyll­gogery­chwyrn­drobwll­llan­tysilio­gogo­goch` — long city name (test string length limits)
   - `Leeds#North` — contains hash `#`
   - `Birming.ham` — includes a period
   - `ScotLandCity` — fictional/non-existent UK city
   - `XxLiverpoolxX` — non-standard formatting with mixed-case and decorative padding
   - `Null` — reserved keyword in many programming languages
   - `CB1 0AA` — valid post codes not supported

**Expected Results:**

- No suggestions shown
- Message: `Postcodes are not supported. Please enter a valid UK city or town name.`
- Input is cleared or stays for correction
- Input formatting is retained
- Valid town suggestions are matched
- Results display correctly on the UI

---

### TC005 — Loading Indicator on Delay

**Priority:** High

**Steps:**

1. Navigate to the application
2. Enter a valid UK city name (e.g., `London`) in the search field
3. Observe the loading spinner or message that appears immediately after submitting the input
4. Simulate a delay in the API response by throttling the network or disconnecting temporarily
5. Wait for 10 seconds to observe the fallback behavior

**Expected Results:**

- Loading spinner or message appears immediately after submitting the input
- If no response is received within 10 seconds, a fallback message is displayed:  
  `Weather data unavailable. Please try again later.`
- The fallback message is clear and user-friendly
- The UI remains responsive, and no errors or crashes occur during the delay

---

### Client-side Issues – 4XX

- **Authentication and Authorization Errors:**
  - 401 – Unauthorized (missing or invalid API key or credentials)
  - 403 – Forbidden (insufficient permissions)
- **Resource and Request Errors:**
  - 404 – Not Found (invalid endpoint or resource does not exist)
  - 405 – Method Not Allowed (unsupported HTTP method)
  - 408 – Request Timeout (client took too long to send the request)
  - 409 – Conflict (conflicting request with current state)
  - 410 – Gone (resource permanently removed)
- **Request Format and Size Errors:**
- 429 – Too Many Requests (due to rapid repeated API calls exceeding rate limits)  
- 409 – Conflict (due to conflicting request with current state of the resource)  
- 410 – Gone (due to requested resource being permanently removed)  
- 413 – Payload Too Large (due to request body size exceeding server limits)  
- 414 – URI Too Long (due to URI exceeding length limits)  
- 415 – Unsupported Media Type (due to unsupported content type in the request)  

- A loading spinner or message appears while the API request is in progress
- After a timeout or error/malformed response, display:  
  > Sorry! We're unable to load the activity rankings right now. Please try again later.
- Show a **"Report Issue"** or **"Raise a Ticket"** button below the error message


   - **Gateway and Service Availability Issues:**  
     - 502 – Bad Gateway (invalid response from upstream server)  
     - 503 – Service Unavailable (server temporarily overloaded or down for maintenance)  
     - 504 – Gateway Timeout (upstream server failing to respond in time)  

   - **Protocol and Storage Issues:**  
     - 505 – HTTP Version Not Supported (unsupported HTTP protocol version)  
     - 507 – Insufficient Storage (server running out of storage space)  

   - **Authentication Issues:**  
     - 511 – Network Authentication Required (client needs to authenticate to gain network access)  
- 501 – Not Implemented (due to requested functionality not supported by the server)  
- 502 – Bad Gateway (due to invalid response from upstream server)  
- 503 – Service Unavailable (due to server being temporarily overloaded or down for maintenance)  
- 504 – Gateway Timeout (due to upstream server failing to respond in time)  
- 505 – HTTP Version Not Supported (due to unsupported HTTP protocol version)  
- 507 – Insufficient Storage (due to server running out of storage space)  
- 511 – Network Authentication Required (due to client needing to authenticate to gain network access)   
**Expected Results:**  
- A loading spinner or message appears while the API request is in progress  
- After a timeout or error/malformed response is received, display the following message:  
  > Sorry! We're unable to load the activity rankings right now. Please try again later.  
- Show a **"Report Issue"** or **"Raise a Ticket"** button below the error message 
---



### Test Case: TC008 —  Handling null JSON response.   
**Priority:** High  
**Steps:**  
1. Select a valid UK town  
2. Simulate API null JSON response.

**Expected Results:**  
- Loading spinner/message appears  
- After timeout, message shown:  
  `Sorry! We're unable to load the activity rankings right now.`
   

---
### Test Case: TC006 — Accessibility and ARIA Compliance  
**Priority:** High  

**Steps:**  
1. Navigate to the application using only the keyboard  
2. Use Tab/Shift+Tab to move focus through all interactive elements  
3. Enter a UK city in the search field and observe autocomplete suggestions  
4. Use screen reader software to interact with the search and results  

**Expected Results:**  
- All interactive elements are reachable and operable via keyboard  
- Autocomplete suggestions are announced by screen readers  
- ARIA roles and labels are correctly applied to search, suggestions, and results  
- No accessibility violations detected by automated tools  

---

### Test Case: TC007 — Browser Compatibility  
**Priority:** Medium  

**Steps:**  
1. Open the application in latest versions of Chrome, Firefox, Edge, and Safari  
2. Perform a search for a UK city and interact with autocomplete and results  

**Expected Results:**  
- UI and autocomplete function consistently across all tested browsers  
- No layout or functional issues observed  
- Activity rankings and weather data display correctly  
---  
### Test Case: TC009 — Autocomplete for Misspelled UK Cities  

**Priority:** Medium  
**Steps:**  
1. Type `Londn` or `Cambrdge`  
2. Wait for autocomplete  

**Expected Results:**  
- No suggestions shown for misspelled cities  
- Optionally, display fallback guidance: `Did you mean...?` to assist users  
- Autocomplete suggestions or fallback guidance displayed within 300 milliseconds  
- Autocomplete responses are expected within 200-500 milliseconds for good user experience.

### Test Case: TC010 — Verify UI responsiveness across devices  
**Priority:** Medium  

**Steps:**  
1. Open the app on desktop, tablet, and mobile devices  
2. Test different screen sizes and orientations  
3. Use the search input, autocomplete suggestions, and view activity rankings  

**Expected Results:**  
- UI elements display correctly without overlap or clipping  
- Autocomplete suggestions and results are fully visible and usable  
- Touch targets/buttons are easily accessible on touch devices  
- Layout adapts fluidly with no horizontal scrolling on small screens  
- Text and icons remain clear and readable  
- No UI glitches or delays across devices  
---
### Test Case: TC011 — Verify keyboard navigation within autocomplete suggestions  
**Priority:** Low  

**Steps:**  
1. Focus on the search input field  
2. Type a partial UK town name (e.g., `Lon`)  
3. Use keyboard arrows (Up/Down) to navigate through autocomplete suggestions  
4. Press Enter to select a suggestion  
---
**Expected Results:**  
- Keyboard arrows highlight suggestions sequentially  
- Pressing Enter selects the highlighted suggestion and triggers activity ranking  
- Focus remains within the autocomplete list while navigating  
- No unexpected focus loss or page scrolling occurs during navigation 
- Verify selecting autocomplete suggestion via keyboard triggers API call. 
---
### Test Case: TC012 — Verify scrollability of ranked activities list  
**Priority:** Low  

**Steps:**  
1. Search for a city/town that generates a long ranked activities list  
2. Observe the activities list display  

**Expected Results:**  
- Ranked activities list is scrollable when content exceeds visible area  
- Scrolling is smooth and does not cut off content  
- All activity items remain accessible and readable during scroll  
---

---

## API Test Cases

### Test Case: TC013 — Weather Ranking for Cold Locations  
**Priority:** High  
**Steps:**  
1. Search `Fort William` or `Aviemore`  
2. Trigger activity ranking request  

**Expected Results:**  
- API ranks Skiing high  
- Justification: e.g., "High snowfall and sub-zero temps"  
- Surfing receives low scores  

---

### Test Case: TC014 — Valid UK City API Response Structure  
**Priority:** High  
**Steps:**  
1. Input `Oxford` and trigger forecast call  

**Expected Results:**  
- API returns valid JSON with:  
  - 7 entries (one per day)  
  - Each entry includes:  
    - Date  
    - Activity  
    - Rank (1–10)  
    - Reasoning  

---

### Test Case: TC015 — API Behavior on Invalid Input  
**Priority:** High  
**Steps:**  
1. Trigger API call with `Tokyo` or `123London`  

**Expected Results:**  
- API returns 400 or 422 error  (due to Bad request)
- Error message: `Unsupported location: Only UK cities allowed. Please check the City or Town name and try again`  
- No forecast data returned  

---

### Test Case: TC016 — API Timeout or Failure  
**Priority:** Medium  
**Steps:**  
1. Simulate API timeout or disconnection  

**Expected Results:**  
- Client receives timeout or fallback message  
- Status: 504 or handled gracefully  
- No partial/incomplete data shown  

---

### Test Case: TC017 — Consistent Ranking Logic  
**Priority:** High  
**Steps:**  
1. Compare weather and activity ranks for multiple UK cities (e.g., `London`, `Brighton`, `Inverness`)  

**Expected Results:**  
- Rankings differ based on weather  
- Same logic applied consistently across inputs  
- Reasoning text aligns with weather patterns  

---

### Test Case: TC018 — Simultaneous multiple user searches for concurrency testing  
**Priority:** Medium  

**Steps:**  
1. Simulate multiple users (e.g., 10 or more) performing searches for different UK towns simultaneously  
2. Monitor API responses and system performance  

**Expected Results:**  
- All API calls return correct ranked activity data without errors  
- System handles concurrent requests without slowdown or failures  
- Response times remain within acceptable limits (e.g., 200-500 ms)  
- No data leakage or mix-up between user requests  
---
### Test Case: TC019 — Performance Testing  
**Priority:** High  

**Objective:**  
Validate that the API and autocomplete feature respond within acceptable performance thresholds.
**Preconditions:**  
- Application is deployed in a test environment with typical load conditions  
- Network latency is stable and monitored  

**Test Steps:**  
1. Enter a valid UK city name (e.g., `London`) in the search box  
2. Measure the time taken for autocomplete suggestions to appear  
3. Select a city from autocomplete suggestions  
4. Measure the API response time for the 7-day activity ranking forecast  

**Expected Results:**  
- Autocomplete suggestions appear within 500 milliseconds of typing  
- API returns the full 7-day activity ranking response within 2 seconds  
- No timeouts or errors occur during the process  

**Notes:**  
- Repeat with multiple city names including long and hyphenated names to verify consistency  
- Record response times for trend analysis and benchmarking  

### Test Case: TC020 — Handling limited listing results (<10)  
**Priority:** Medium  

**Steps:**  
1. Search for a UK town that returns fewer than 10 autocomplete suggestions  
2. Observe the suggestions list  

**Expected Results:**  
- Suggestions list includes all matching towns (less than 10)  
- Remaining slots are supplemented with popular UK cities or sponsored locations  
  - Sponsored locations are determined based on business agreements or promotional campaigns.  
  - Sponsored locations are displayed with a label such as "Sponsored" to differentiate them from regular suggestions.  
- User can select supplemented suggestions to trigger activity rankings  
- UI clearly differentiates supplemented suggestions if needed  
---

## Clarifications/ assumptions
- Autocomplete must trigger after 2–3 characters  
- UK-only city/town restrictions enforced at both UI and API levels  
- No multi-location inputs supported 
- Post codes are currently not supported. Only City or town names supported. 
- Input is case-insensitive
- Ranking is not based on timings and list is based on day
- Special characters like `'`, `-`, and spaces should be preserved  
- Rankings are based on temp, precipitation, wind, and cloud cover

## Suggestions for Enhancing User Experience and Business Values  
*(Future enhancements or optional features requiring backend and UI changes.)*

### Short-Term Enhancements  
- Show a "Report Issue" or "Raise a Ticket" button if users experience issues.  
- Use contextual tips or notifications to educate users on optimal activity timing.  

### Medium-Term Enhancements  
- When fewer than 10 results are available, the UI offers clearly differentiated supplemented suggestions (e.g., nearby cities) to enhance user choice and engagement. For example, supplemented suggestions could appear in a lighter font color or with a label like "Suggested" or "Nearby" next to the city name to visually distinguish them from regular results.  
- Highlight trending or seasonal activities to encourage exploration beyond weather data.  

### Long-Term Enhancements  
- Enable users to save favorite cities and activities for quick future access.  
- Display user reviews or ratings for activities to build trust and aid decision-making.  

**
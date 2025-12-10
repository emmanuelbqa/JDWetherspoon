# Ale Finder Feature Test Plan

## Overview

This test plan outlines how the Ale Finder feature will be tested from a user and product-behaviour perspective. The document covers functional areas (map behaviour, navigation, ale search, filters, pub-level ale information, and notifications) as well as non-functional considerations like network reliability and basic performance checks. Gherkin scenario examples at the very bottom.

## Scope

This test plan covers:

- User navigation into the Ale Finder and the initial loading behaviour.
- Map rendering, pub pin accuracy, and user location handling.
- Switching between map and list views.
- Ale search using name, type, ABV, and distance filters.
- Viewing ale availability at individual pubs, including "available" and "coming soon" sections.
- User notification flows for ale availability.
- Graceful handling of network issues and partial data.

The focus is end-to-end functionality as experienced by user.

## Out of Scope

The following items are explicitly excluded:

- Backend API testing.
- Internal tools used to manage ale data or update pub records.
- Payment, ordering, or menu systems unrelated to the Ale Finder.
- Full accessibility audits (only basic checks included).
- Performance benchmarking at scale (beyond general responsiveness checks).

## Dependencies

Testing depends on:

- Stable API endpoints for ale data and pub information.
- Availability of the mapping service used by the app.
- Location services working correctly on devices.
- Test data that includes a meaningful spread of ales and pubs.
- App builds configured with correct permissions and feature flags.

Any disruption to these dependencies may block specific test flows.

## Environments

Testing will take place across:

- **Devices**: Physical iOS and Android devices.
- **OS Versions**: Current release + one major version back.
- **Networks**: High-speed WiFi, 4G, 3G, and throttled/unstable conditions.
- **Build Types**: Production build provided.

Real devices are preferred due to GPS behaviour.

## Other Tools

- **Charles Proxy / Proxyman**: To inspect related API calls, confirm filter behaviour, and debug map data requests.
- **Android Studio / Xcode**: for device logs, permission state testing, and installing test builds.
- **BrowserStack / Sauce Labs** (if available): for expanding device and OS coverage.
- **Jira / TestRail**: for managing test cases and tracking defects.
- **Confluence**: for maintaining this test plan and any related documentation.
- **Firebase Crashlytics**: to capture crashes or runtime issues during testing.

## Data Requirements

The following data conditions are needed to test effectively:

- Pubs with a mix of ale availability: available, low stock, and coming soon.
- Ales representing multiple categories (Golden, Amber, Dark, Pale, etc.).
- Pubs at various distances to validate distance filtering.
- At least one pub with no ales to confirm empty-state handling.
- Notification permission conditions (fresh install, allowed, and denied).

Realistic test data will help minimise false outcomes.

## Test Approach

This approach reflects how we would realistically test the Ale finder feature.

- Start with a walkthrough of the full journey to get a sense of expected behaviour and identify any unclear areas.
- Prioritise the main user flows: loading pubs, scrolling to list view, searching for ales.
- Use exploratory passes to uncover behaviour not explicitly defined by design (e.g., how map pans around clusters of pubs).
- Retest key journeys after applying filters or adjusting distance/ABV to ensure nothing regresses or conflicts.
- Check behaviour on both strong and weak networks, I assume the feature relies heavily on external data.
- Validate firsttime, allowed, and denied permission states for both location and notifications.

## Test Strategy

The intention is not to test every minor variation but to ensure the feature behaves reliably in realistic user conditions.

- Focus first on the flows that users rely on the most, such as whether the map loads pubs correctly and whether ale results match the applied filters.
- Build confidence incrementally: confirm the basics work before adding filters, low network conditions, or permission changes.
- Where behaviour differs slightly between devices (e.g., GPS accuracy), document any caveats so the team has awareness.
- Verify data consistency across map → list → pub details, since mismatches can confuse users.
- Use naturalistic data rather than curated data sets where possible, as this tends to reveal more realistic issues.

## 1. What the Feature Does (My Understanding)

The Ale Finder lets users:

- See pubs on a map (with their proximity)
- Switch to a list of pubs
- Search for ales (by name, type, ABV, distance)
- View which ales a specific pub has available or coming soon
- Get notified when a "coming soon" ale becomes available

I'll treat this as a feature that relies heavily on location services + map rendering + remote ale availability data.

## 2. Functional Test Areas (Summarised)

Below are the main areas I'd cover.

### 2.1 Navigation & Initial Load

- Open the app then Finish onboarding then Tap **Ale Finder**.
- Check that the map loads, user location displays (if allowed), and pubs appear.
- If location is denied, make sure the app doesn't break and shows a fallback state.

### 2.2 Map Behaviour

- Pubs appear in the correct places.
- Map tiles load consistently when panning or zooming.
- Selecting a pub pin shows the expected card.

### 2.3 Switching to List View

- Switch easily from **MAP** to **LIST**.
- Confirm list sorting (usually distance-based). Might need to validate the distances with real GPS.

### 2.4 Ale Search

- Search for an ale by name.
- Validate that an existing ale appears with appropriate details.
- For a non-existent name, app should show an empty state instead of a broken UI.

### 2.5 Filters

- **Ale type**: Try selecting one and multiple types.
- **ABV slider**: Check the app respects the boundaries
- **Distance**: Pull the slider down to a small radius and confirm pubs disappear logically.
- Combined filtering narrows results logically.

### 2.6 Pub Ale Information

- Selecting a pub to "View Ale Selection" should show full ale list.
- Check that "Coming soon" ales appear under the correct section.
- Colour indicators/ABV values should match the ale data.

### 2.7 Notifications

- Tap the bell icon for a "coming soon" ale.
- First-time behaviour should trigger OS permissions.
- If already granted, app should just confirm subscription.

### 2.8 Error Handling

- Poor network to map loading, ale lists, pub lists should degrade gracefully.
- If data fails to load, the user should see a retry path.
- If GPS is unreliable (common indoors), distances may fluctuate — app shouldn't crash.

## 3. Non-Functional Areas at High-Level

Keeping this light and practical:

### Performance

- Map responsiveness on mid/low-end Android devices.
- List scrolling for dense pub areas (e.g., London).

### Network

- 3G and unstable WiFi behaviour.
- Transitioning between WiFi to Mobile data.

### UX / Usability

- Text legibility (ABV %, ale descriptions).
- Screen reader behaviour (if supported).
- Orientation changes (if allowed by app).

### Reliability

- Check ale data is consistent between map and pub ale list.
- No memory spikes when interacting with maps.

## 4. Key Edge Cases (Important Ones Only)

- No pubs at all in the selected radius.
- Location permission toggled off mid-session.
- Ale API returns empty results.
- Pub temporarily closed/closed.
- User offline when opening Ale Finder.

## 5. Gherkin Scenarios

Below are condensed versions of the main scenarios, written in Gherkin but in a more natural, less textbook style.

### Scenario: Opening Ale Finder and seeing nearby pubs

```
Given the user has completed onboarding
When they open the Ale Finder from the bottom navigation
Then the map should appear with pubs shown around their location (if permission was granted)
And if permission was not granted the user should still see the map but without their blue location marker
```

### Scenario: Switching to list view

```
Given the user is viewing the Ale Finder map
When they tap the LIST option
Then the app should show a list of pubs
And the list should generally be sorted by nearest first
```

### Scenario: Searching for a specific ale

```
Given the user is on the ale search screen
When they enter the ale name "ABC Dragon" and search
Then the ale should appear in the results if it exists
And it should show the ABV, colour indicator and short description
```

### Scenario: Filtering ales by type and ABV

```
Given the user is on the ale search screen
When they select the ale type "Golden" and set the ABV between 4% and 6%
And they apply the filters
Then the results should only include pubs that serve ales matching those criteria
```

### Scenario: Subscribing to a notification for a coming soon ale

```
Given an ale is listed as coming soon
When the user taps the notification bell
Then the app should either ask for notification permission or confirm the subscription
```

### Scenario: Poor network experience

```
Given the user has weak or unstable connectivity
When they open the Ale Finder
Then the app should show loading states instead of freezing
And display an error or retry option if data cannot be fetched
```


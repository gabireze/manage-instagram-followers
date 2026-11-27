# Changelog

## 1.2.2

- Fixed connection loading and cross-checked reciprocal relationships when Instagram omits followed accounts from a page.
- Verified follow, unfollow, and canceled requests with Instagram before updating the list.
- Added batch follow and a session list for following accounts again after unfollowing.
- Added exact username lookup on Instagram and improved local search and filters.
- Reworked the layout for smaller viewports and refined English and Brazilian Portuguese messages.

## 1.2.1

- Added newest-first and oldest-first sorting while preserving Instagram's connection order.
- Added English and Portuguese labels for both chronological sort options.

## 1.2.0

- Added an elegant responsive dark interface in English and Portuguese.
- Added a one-click Find non-followers workflow.
- Fixed incorrect relationship labels on the first list load.
- Restored and verified Follow and Unfollow behavior against Instagram state.
- Added relationship counts, filters, sorting, search, refresh, and update time.
- Added confirmation before unfollowing and a rate-limited batch cleanup flow.
- Added a privacy-safe diagnostic report.
- Opened the extension in a fresh Instagram tab for consistent startup.
- Simplified onboarding so connection lists appear only after the main action.
- Persisted safety limits in extension session storage.
- Added automated regression tests for relationship logic.

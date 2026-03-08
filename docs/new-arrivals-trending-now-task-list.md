# New Arrivals + Trending Now: Engineering Task List

1. Replace seeded in-memory inventory snapshots with warehouse inventory events (CDC stream or inventory service table).
2. Replace deterministic velocity seeds with real analytics aggregates for `viewEvents` and `addToCartEvents` over a rolling 72-hour window.
3. Calibrate and version the `calculateTrendingNowScore` weighting model with analytics and merchandising stakeholders.
4. Add API auth/rate-limit middleware if feed endpoints are promoted beyond internal homepage usage.
5. Add caching strategy (Edge cache or server cache with TTL) for `/api/homepage/new-arrivals` and `/api/homepage/trending-now`.
6. Wire `NewArrivalsFeedShell` controls to endpoint query params so sort state is reflected in URL and API calls.
7. Add telemetry for feed fetch latency, empty-feed rates, and click-through from both rails.
8. Add contract tests for API response schemas and regression tests for ranking tie-break behavior.
9. Define fallback behavior when analytics is delayed or inventory feed is unavailable (stale cache vs. curated fallback).
10. Run accessibility checks for the new sort controls and ensure keyboard/assistive tech interactions meet WCAG expectations.

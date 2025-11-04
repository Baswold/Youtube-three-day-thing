# Next Action Plan for Three-Way AI Director

Stabilisation goals from the previous iteration are now implemented: the missing vision brief has been restored, required API keys are validated on boot, upstream calls time out with structured errors, and the health endpoint surfaces persona-level readiness. The focus now shifts to deepening test coverage and preparing the system for richer operator tooling.

## 1. Expand automated coverage
- Introduce integration tests that exercise `/api/claude` and `/api/guest` with mocked vendor clients to verify multipart handling.
- Add unit tests for context builders, rate limiting, and error utilities to prevent regressions as prompts and policies evolve.
- Wire both `npm test` (Jest) and `npm run test:node` (Node test runner) into continuous integration so every PR runs both suites.

## 2. Improve observability and developer ergonomics
- Replace ad-hoc logging with a structured logger that emits request IDs, session IDs, and timing data.
- Expose lightweight metrics (latencies, active sessions, rate-limit hits) for future dashboards.
- Add local mock services or fixtures so contributors without API keys can exercise the UI and automated tests.

## 3. Polish the browser console experience
- Surface health-status feedback directly on each persona button and show request IDs when errors occur.
- Ensure layout responsiveness for smaller screens and add accessibility affordances (keyboard shortcuts, ARIA labels).
- Package AI audio responses into downloadable assets when a session ends to support manual QA and editing workflows.

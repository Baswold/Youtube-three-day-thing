# Next Action Plan for Three-Way AI Director

The following backlog distils immediate follow-up work now that the automated test configuration has been repaired. It focuses on stabilising the current MVP so the next iteration can align with the broader vision described in internal documentation (note: `vision.md` is currently absent from the repository—confirm its location or recreate it).

## 1. Restore and clarify product vision
- Locate the missing `vision.md` or capture the intended goals in a new canonical document so future work has an authoritative reference.
- Reconcile the recovered vision with the existing improvement backlog in `docs/IMPROVEMENTS.md` to produce a prioritised roadmap.

## 2. Harden backend reliability
- Add startup validation that fails fast when required API keys are missing instead of deferring to runtime errors.
- Implement timeouts and structured error responses around transcription, LLM, and TTS requests to guard against vendor stalls.
- Extend the health check so the UI can selectively disable unavailable personas without blocking the entire session flow.

## 3. Expand automated coverage
- Introduce integration tests that exercise `/api/claude` and `/api/guest` with mocked vendor clients to verify multipart handling.
- Add unit tests for context builders, rate limiting, and error utilities to prevent regressions as prompts and policies evolve.
- Wire both `npm test` (Jest) and `npm run test:node` (Node test runner) into continuous integration so every PR runs both suites.

## 4. Improve observability and developer ergonomics
- Replace ad-hoc logging with a structured logger that emits request IDs, session IDs, and timing data.
- Expose lightweight metrics (latencies, active sessions, rate-limit hits) for future dashboards.
- Add local mock services or fixtures so contributors without API keys can exercise the UI and automated tests.

## 5. Polish the browser console experience
- Surface health-status feedback directly on each persona button and show request IDs when errors occur.
- Ensure layout responsiveness for smaller screens and add accessibility affordances (keyboard shortcuts, ARIA labels).
- Package AI audio responses into downloadable assets when a session ends to support manual QA and editing workflows.

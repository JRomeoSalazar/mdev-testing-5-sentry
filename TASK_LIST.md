# Task List

- [x] Scaffold Vite + React + TypeScript project with `@sentry/react`
- [x] Initialize Sentry from `VITE_SENTRY_DSN`
- [x] Wrap `ShoppingCart` with `Sentry.ErrorBoundary` (fallback + showDialog)
- [x] Add intentional error in `CartItem` for `test-error` id
- [x] Add GitHub Actions CI (build) and README badges
- [ ] Set real DSN in `.env` and validate the issue in the Sentry dashboard
- [ ] Remove the intentional error from `CartItem` after validation

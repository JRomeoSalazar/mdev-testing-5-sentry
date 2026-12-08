# Task List

- [x] Scaffold Vite + React + TypeScript project with `@sentry/react`
- [x] Initialize Sentry from `VITE_SENTRY_DSN`
- [x] Wrap `ShoppingCart` with `Sentry.ErrorBoundary` (fallback + showDialog)
- [x] Add intentional error in `CartItem` for `test-error` id
- [x] Add GitHub Actions CI (build) and README badges
- [x] Create Sentry project `mdev-testing-5-sentry`, set DSN in `.env` and validate the issue (MDEV-TESTING-5-SENTRY-1)
- [x] Add `product-catalog` feature (`ProductCatalog`, `ProductCard`) and move cart state to `useCart`
- [x] Add custom `cart` breadcrumb (`Sentry.addBreadcrumb`) in `ProductCard.handleAddToCart`, before `addToCart`
- [x] Validate in Sentry that *Added item to cart* appears in the issue's breadcrumbs before the error (MDEV-TESTING-5-SENTRY-1, event `142e7cc9`)
- [ ] Remove the intentional error from `CartItem` after validation
- [ ] If deployed: set `VITE_SENTRY_DSN`, `release` and production sample rates on the host
- [ ] Upload source maps with `@sentry/vite-plugin` (needs `SENTRY_AUTH_TOKEN`, never committed)

## Notes

- The `showDialog` feedback dialog does not open in `npm run dev`: React `StrictMode` remounts the
  boundary and removes the SDK's dialog listener. It works in the production build (`npm run build && npm run preview`).

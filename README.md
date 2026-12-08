# Sentry Error Boundary Demo

Minimal React + TypeScript (Vite) app showing graceful error handling with `Sentry.ErrorBoundary`.

## Setup

```bash
npm install
cp .env.example .env   # then set VITE_SENTRY_DSN
npm run dev
```

## Structure

- `src/instrument.ts` – `Sentry.init` (reads `VITE_SENTRY_DSN`)
- `src/App.tsx` – wraps `ShoppingCart` in `Sentry.ErrorBoundary` (`fallback` + `showDialog`)
- `src/features/shopping-cart/components/CartItem.tsx` – throws on purpose when `item.id === 'test-error'`

## Validating the error boundary

1. Click **Add "test-error" item**.
2. The cart is replaced by the fallback ("Something went wrong with the shopping cart"); the counter below still works.
3. The Sentry feedback dialog opens.
4. In Sentry → Issues, check for `Test error boundary - intentional` with the React component stack.
5. Click **Reset cart** to remount the cart.

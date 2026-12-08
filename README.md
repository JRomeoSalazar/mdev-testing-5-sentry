# Sentry Error Boundary Demo

[![CI](https://github.com/JRomeoSalazar/mdev-testing-5-sentry/actions/workflows/ci.yml/badge.svg)](https://github.com/JRomeoSalazar/mdev-testing-5-sentry/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Sentry](https://img.shields.io/badge/Sentry-React%20SDK%2011-362D59?logo=sentry&logoColor=white)
![Node](https://img.shields.io/badge/node-%5E20.19%20%7C%7C%20%3E%3D22.12-339933?logo=node.js&logoColor=white)

A minimal React + TypeScript app that shows **graceful error handling** with
[`Sentry.ErrorBoundary`](https://docs.sentry.io/platforms/javascript/guides/react/features/error-boundary/).

Without an error boundary, an error in a single component unmounts the whole React tree
and the user sees a blank page. With `Sentry.ErrorBoundary`, the error stays inside the
failing component: a fallback UI is shown, the error is reported to Sentry with its
component stack, and the rest of the app keeps working.

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Validating the error boundary](#validating-the-error-boundary)
- [User journey breadcrumbs](#user-journey-breadcrumbs)
- [Roadmap](#roadmap)

## Features

- 🛡️ `ShoppingCart` wrapped in `Sentry.ErrorBoundary`, so a failure there does not take down the whole page
- 🧯 Fallback UI with a **Reset cart** button that remounts the cart without reloading the page
- 💬 Sentry user feedback dialog (`showDialog`) shown when the error happens
- 🧪 Built-in trigger to throw an intentional error from `CartItem`
- 🍞 Custom `cart` breadcrumb on every **Add to cart**, so Sentry issues show what the user did before the crash
- 🔐 DSN loaded from environment variables, never committed

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Static typing |
| [Vite](https://vite.dev/) | Dev server and bundler |
| [@sentry/react](https://docs.sentry.io/platforms/javascript/guides/react/) | Error monitoring and error boundary |

## Getting started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`
- A [Sentry](https://sentry.io/) project (React platform) and its DSN

### Installation

```bash
git clone git@github.com:JRomeoSalazar/mdev-testing-5-sentry.git
cd mdev-testing-5-sentry
npm install
```

### Configuration

Copy the example env file and set your DSN:

```bash
cp .env.example .env
```

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_SENTRY_DSN` | Yes | Sentry project DSN. If missing, the app still runs but nothing is reported. |

### Run

```bash
npm run dev
```

Then open http://localhost:5173.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```text
src/
├── instrument.ts                  # Sentry.init (runs before the app renders)
├── main.tsx                       # React entry point
├── App.tsx                        # Catalog + Sentry.ErrorBoundary around ShoppingCart
├── index.css
└── features/
    ├── product-catalog/
    │   ├── types.ts               # Product
    │   ├── products.ts            # Sample products (includes the "test-error" one)
    │   └── components/
    │       ├── ProductCatalog.tsx
    │       └── ProductCard.tsx    # Adds the "cart" breadcrumb before addToCart
    └── shopping-cart/
        ├── types.ts
        ├── hooks/
        │   └── useCart.ts         # Cart state: addToCart / clearCart
        └── components/
            ├── ShoppingCart.tsx   # Renders the cart items and total
            └── CartItem.tsx       # Throws on purpose for id "test-error"
```

## How it works

```tsx
<Sentry.ErrorBoundary
  fallback={({ resetError }) => <CartFallback resetError={resetError} />}
  onReset={clearCart}
  showDialog
>
  <ShoppingCart items={items} />
</Sentry.ErrorBoundary>
```

- **`fallback`**: UI rendered instead of the cart when one of its children throws.
- **`showDialog`**: opens the Sentry feedback dialog so the user can describe what happened.
- **`resetError`**: clears the boundary's error state and remounts the cart.
- **`onReset`**: empties the cart. Cart state lives in `App` (outside the boundary), so
  without this the broken item would throw again right after the reset.

## Validating the error boundary

1. Click **Add to cart** on **Broken product**.
2. The cart is replaced by *"Something went wrong with the shopping cart"*. The counter
   below the cart is outside the boundary and still works.
3. The Sentry feedback dialog opens.
4. In **Sentry → Issues**, look for `Test error boundary - intentional` and check that the
   React component stack is shown.
5. Click **Reset cart** to recover.

## User journey breadcrumbs

Breadcrumbs are the trail of events Sentry attaches to an issue: they answer *"what did
the user do before the crash?"*. The SDK records clicks, console output, `fetch`/XHR and
URL changes automatically. `ProductCard` adds a custom breadcrumb with business context
**before** calling `addToCart`, so the intent is recorded even if the update crashes:

```ts
Sentry.addBreadcrumb({
  message: 'Added item to cart',
  category: 'cart',   // groups related events: 'cart', 'navigation', 'api'...
  level: 'info',      // 'info' normal, 'warning' suspicious, 'error' problematic
  data: { productId, productName, price, quantity },
})
```

### Validating the breadcrumbs

1. Add **Mechanical keyboard** to the cart (optionally change the quantity first).
2. Add **Broken product**: `CartItem` throws and the boundary shows the fallback.
3. In **Sentry → Issues**, open `Test error boundary - intentional` and go to the
   **Breadcrumbs** section.
4. Check the timeline: the `cart` breadcrumbs *Added item to cart* (with `productId`,
   `productName`, `price` and `quantity` in their data) appear **before** the error,
   next to the automatic `ui.click` breadcrumbs.

> The app has no router, so there is no automatic `navigation` breadcrumb such as
> *"Visited /products"*: the SDK only records those when the URL changes.

## Roadmap

See [TASK_LIST.md](TASK_LIST.md).

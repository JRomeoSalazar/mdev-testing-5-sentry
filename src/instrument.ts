import * as Sentry from '@sentry/react'

const dsn = import.meta.env.VITE_SENTRY_DSN

if (!dsn) {
  console.warn('[Sentry] VITE_SENTRY_DSN is not set. Errors will not be reported.')
}

Sentry.init({
  dsn,
  environment: import.meta.env.MODE,
})

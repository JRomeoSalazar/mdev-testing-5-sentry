import { useState } from 'react'
import * as Sentry from '@sentry/react'
import { ShoppingCart } from './features/shopping-cart/components/ShoppingCart'

function CartFallback({ resetError }: { resetError: () => void }) {
  return (
    <div className="cart-fallback" role="alert">
      <p>Something went wrong with the shopping cart</p>
      <button onClick={resetError}>Reset cart</button>
    </div>
  )
}

export default function App() {
  // Lives outside the boundary: proves the rest of the app keeps working
  const [clicks, setClicks] = useState(0)

  return (
    <main>
      <h1>Sentry Error Boundary Demo</h1>

      <Sentry.ErrorBoundary
        fallback={({ resetError }) => <CartFallback resetError={resetError} />}
        showDialog
      >
        <ShoppingCart />
      </Sentry.ErrorBoundary>

      <div className="counter">
        <p>This section is outside the error boundary.</p>
        <button onClick={() => setClicks((c) => c + 1)}>Clicked {clicks} times</button>
      </div>
    </main>
  )
}

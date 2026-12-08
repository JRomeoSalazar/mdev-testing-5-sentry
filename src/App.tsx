import { useState } from 'react'
import * as Sentry from '@sentry/react'
import { ProductCatalog } from './features/product-catalog/components/ProductCatalog'
import { PRODUCTS } from './features/product-catalog/products'
import { ShoppingCart } from './features/shopping-cart/components/ShoppingCart'
import { useCart } from './features/shopping-cart/hooks/useCart'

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
  const { items, addToCart, clearCart } = useCart()

  return (
    <main>
      <h1>Sentry Error Boundary Demo</h1>

      <ProductCatalog products={PRODUCTS} onAddToCart={addToCart} />

      {/* Cart state lives outside the boundary, so it must be cleared on reset or the broken item throws again */}
      <Sentry.ErrorBoundary
        fallback={({ resetError }) => <CartFallback resetError={resetError} />}
        onReset={clearCart}
        showDialog
      >
        <ShoppingCart items={items} />
      </Sentry.ErrorBoundary>

      <div className="counter">
        <p>This section is outside the error boundary.</p>
        <button onClick={() => setClicks((c) => c + 1)}>Clicked {clicks} times</button>
      </div>
    </main>
  )
}

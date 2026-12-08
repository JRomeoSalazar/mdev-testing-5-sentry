import { useState, type ChangeEvent } from 'react'
import * as Sentry from '@sentry/react'
import type { Product } from '../types'

export const MIN_QUANTITY = 1
export const MAX_QUANTITY = 10

const CART_BREADCRUMB_CATEGORY = 'cart'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product, quantity: number) => void
}

function clampQuantity(value: number): number {
  if (!Number.isInteger(value)) return MIN_QUANTITY
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, value))
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(MIN_QUANTITY)

  const handleQuantityChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuantity(clampQuantity(Number(event.target.value)))
  }

  const handleAddToCart = () => {
    // Recorded BEFORE updating the cart so the user's intent is in the trail even if the update crashes
    Sentry.addBreadcrumb({
      message: 'Added item to cart',
      category: CART_BREADCRUMB_CATEGORY,
      level: 'info',
      data: {
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity,
      },
    })
    onAddToCart(product, quantity)
  }

  return (
    <li className="product-card">
      <span>
        {product.name} — ${product.price.toFixed(2)}
      </span>
      <label>
        Qty{' '}
        <input
          type="number"
          min={MIN_QUANTITY}
          max={MAX_QUANTITY}
          value={quantity}
          onChange={handleQuantityChange}
        />
      </label>
      <button onClick={handleAddToCart}>Add to cart</button>
    </li>
  )
}

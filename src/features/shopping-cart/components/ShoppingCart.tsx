import { useState } from 'react'
import type { CartItemData } from '../types'
import { CartItem, TEST_ERROR_ITEM_ID } from './CartItem'

const SAMPLE_PRODUCT: Omit<CartItemData, 'quantity'> = {
  id: 'keyboard',
  name: 'Mechanical keyboard',
  price: 89.9,
}

const TEST_ERROR_PRODUCT: Omit<CartItemData, 'quantity'> = {
  id: TEST_ERROR_ITEM_ID,
  name: 'Broken product',
  price: 0,
}

export function ShoppingCart() {
  const [items, setItems] = useState<CartItemData[]>([])

  const addItem = (product: Omit<CartItemData, 'quantity'>) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section>
      <h2>Shopping cart</h2>
      <button onClick={() => addItem(SAMPLE_PRODUCT)}>Add keyboard</button>
      <button onClick={() => addItem(TEST_ERROR_PRODUCT)}>Add "test-error" item</button>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
      )}
      <p>
        <strong>Total: ${total.toFixed(2)}</strong>
      </p>
    </section>
  )
}

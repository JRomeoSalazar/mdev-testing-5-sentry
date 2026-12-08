import type { CartItemData } from '../types'
import { CartItem } from './CartItem'

interface ShoppingCartProps {
  items: CartItemData[]
}

export function ShoppingCart({ items }: ShoppingCartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section>
      <h2>Shopping cart</h2>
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

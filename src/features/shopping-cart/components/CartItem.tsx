import type { CartItemData } from '../types'

export const TEST_ERROR_ITEM_ID = 'test-error'

interface CartItemProps {
  item: CartItemData
}

export function CartItem({ item }: CartItemProps) {
  // Intentional error to verify Sentry.ErrorBoundary. Remove after validation.
  if (item.id === TEST_ERROR_ITEM_ID) {
    throw new Error('Test error boundary - intentional')
  }

  return (
    <li>
      {item.name} × {item.quantity} — ${(item.price * item.quantity).toFixed(2)}
    </li>
  )
}

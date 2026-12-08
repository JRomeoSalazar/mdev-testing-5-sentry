import { useCallback, useState } from 'react'
import type { Product } from '../../product-catalog/types'
import type { CartItemData } from '../types'

export function useCart() {
  const [items, setItems] = useState<CartItemData[]>([])

  const addToCart = useCallback((product: Product, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1) return

    setItems((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }
      return [...current, { ...product, quantity }]
    })
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  return { items, addToCart, clearCart }
}

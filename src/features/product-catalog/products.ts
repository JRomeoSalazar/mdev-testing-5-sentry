import { TEST_ERROR_ITEM_ID } from '../shopping-cart/components/CartItem'
import type { Product } from './types'

export const PRODUCTS: Product[] = [
  { id: 'keyboard', name: 'Mechanical keyboard', price: 89.9 },
  { id: 'mouse', name: 'Wireless mouse', price: 29.5 },
  // Adding this one makes CartItem throw, to test the error boundary and breadcrumbs
  { id: TEST_ERROR_ITEM_ID, name: 'Broken product', price: 0 },
]

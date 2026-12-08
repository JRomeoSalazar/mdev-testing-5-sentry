import type { Product } from '../product-catalog/types'

export interface CartItemData extends Product {
  quantity: number
}

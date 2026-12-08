import type { Product } from '../types'
import { ProductCard } from './ProductCard'

interface ProductCatalogProps {
  products: Product[]
  onAddToCart: (product: Product, quantity: number) => void
}

export function ProductCatalog({ products, onAddToCart }: ProductCatalogProps) {
  return (
    <section>
      <h2>Products</h2>
      <ul className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </ul>
    </section>
  )
}

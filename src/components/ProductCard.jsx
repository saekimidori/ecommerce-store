import { AddToCartButton } from "./AddToCartButton"
import { QuantityControls } from "./QuantityControls"

export function ProductCard({
  products, 
  onViewDetails,
  cart,
  onAddToCart,
  onUpdateQuantity}) {
    return (
      products.map(product => (
        <article key={product.id}>
          <img src={product.images[0]} alt={product.title} />
          <h2>{product.title}</h2>
          <p className="rating"><strong>Rating:</strong> {product.rating}</p>
          <p className="price">${product.price}</p>
          <div className="card-actions">
            <button 
              onClick={() => onViewDetails(product)}>
                View Details
            </button>
            {/* {cart.includes(product.id) ? 
            <QuantityControls
              quantity={product.quantity}
              onChange={newQty => onUpdateQuantity(product.id, newQty)}
            /> : */}
            <AddToCartButton 
              product={product}
              cart={cart}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
            />
            {/* } */}
          </div>
        </article>
      ))
    )
}
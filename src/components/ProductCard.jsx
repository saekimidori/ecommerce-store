import { useState, useRef } from "react"

export function ProductCard({
  products, 
  onViewDetails, 
  cart, 
  onAddToCart}) {
    const [justAddedId, setJustAddedId] = useState(null)
    const timerRef = useRef(null)

    function handleAdd(product) {
      onAddToCart(product)
      setJustAddedId(product.id)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        setJustAddedId(null)
      }, 1500)
    }

    return (
      products.map(product => (
        <article key={product.id}>
          <img src={product.images[0]} alt={product.title} />
          <h2>{product.title}</h2>
          <p className="rating"><strong>Rating:</strong> {product.rating}</p>
          <p className="price">${product.price}</p>
          <div className="card-actions">
            <button 
              className="view-details"
              onClick={() => onViewDetails(product)}>View Details</button>
            <button className="add-to-cart" onClick={() => handleAdd(product)}>
                {justAddedId === product.id ? 'Added to Cart!' 
                  : cart.some(item => item.id === product.id) 
                  ? 'In Cart' 
                  : 'Add to Cart'}
            </button>
          </div>
        </article>
      ))
    )
}
export function ProductCard({products, onViewDetails}) {
  return (
    products.map(product => (
      <article key={product.id}>
        <img src={product.images[0]} alt={product.title} />
        <h2>{product.title}</h2>
        <p><strong>Rating:</strong> {product.rating}</p>
        <p className="price">${product.price}</p>
        <div className="card-actions">
          <button 
            className="view-details"
            onClick={() => onViewDetails(product)}>View Details</button>
          <button className="add-to-cart">Add to Cart</button>
        </div>
      </article>
    ))
  )
}
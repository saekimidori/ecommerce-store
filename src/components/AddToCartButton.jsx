import { useRef, useEffect } from 'react'
import { QuantityControls } from './QuantityControls'

export function AddToCartButton ({
    product,
    cart,
    onAddToCart,
    onUpdateQuantity}) {
    const timerRef = useRef(null)

    useEffect(() => () => clearTimeout(timerRef.current), [])

    const cartItem = cart.find(item => item.id === product.id)

    if (cartItem) {
      return (
        <QuantityControls 
          quantity={cartItem.quantity}
          onChange={newQty => onUpdateQuantity(product.id, newQty)}
        />
      )
    }

    return (
        <button onClick={() => onAddToCart(product)}>
            Add to Cart
        </button>
    )
}
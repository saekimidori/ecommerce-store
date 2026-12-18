import { useState, useRef, useEffect } from 'react'
import { QuantityControls } from './QuantityControls'

export function AddToCartButton ({
    product,
    cart,
    onAddToCart,
    onUpdateQuantity}) {
    // const [justAdded, setJustAdded] = useState(false)
    const timerRef = useRef(null)

    useEffect(() => () => clearTimeout(timerRef.current), [])

    // function handleAdd() {
    //   onAddToCart(product)
    //   // setJustAdded(true)
    //   // clearTimeout(timerRef.current)
    //   // timerRef.current = setTimeout(() => {
    //   //   setJustAdded(false)
    //   // }, 1500)
    // }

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
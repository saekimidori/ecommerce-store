import { useState, useRef, useEffect } from 'react'

export function AddToCartButton ({
    product,
    cart,
    onAddToCart}) {
    const [justAdded, setJustAdded] = useState(false)
    const timerRef = useRef(null)

    useEffect(() => () => clearTimeout(timerRef.current), [])

    function handleAdd(product) {
      onAddToCart(product)
      setJustAdded(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        setJustAdded(false)
      }, 1500)
    }

    const inCart = cart.some(item => item.id === product.id)
    const label = justAdded ? 'Added to Cart!' : inCart ? 'In Cart' : 'Add to Cart'

    return (
        <button onClick={handleAdd}>
            {label}
        </button>
    )
}
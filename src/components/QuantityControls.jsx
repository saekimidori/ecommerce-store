export function QuantityControls ({
    quantity,
    onChange}) {
        return(
            <div className="quantity-controls">
                <button onClick={() => onChange(quantity - 1)}>-</button> 
                {quantity} 
                <button onClick={() => onChange(quantity + 1)}>+</button>
            </div>
        )
}
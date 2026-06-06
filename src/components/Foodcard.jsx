import { useState } from "react";

function FoodCard({ item, addToCart }) {

  const [quantity, setQuantity] = useState(1);

  // Increase Quantity
  const increase = () => {
    setQuantity(quantity + 1);
  };

  // Decrease Quantity
  const decrease = () => {

    if (quantity > 1) {
      setQuantity(quantity - 1);
    }

  };

  // Add Item Multiple Times
  const handleAddToCart = () => {

    for (let i = 0; i < quantity; i++) {
      addToCart(item);
    }

    alert(`${quantity} ${item.name} Added`);
  };

  return (
    <div className="card">

      <img src={item.image} alt={item.name} />

      <h2>{item.name}</h2>

      <p>₹ {item.price}</p>

      {/* Quantity Buttons */}

      <div className="qty-box">

        <button onClick={decrease}>-</button>

        <span>{quantity}</span>

        <button onClick={increase}>+</button>

      </div>

      {/* Add To Cart Button */}

      <button
        className="add-btn"
        onClick={handleAddToCart}
      >
        Add To Cart
      </button>

    </div>
  );
}

export default FoodCard;
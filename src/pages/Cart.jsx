function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
}) {

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <h2>Cart is Empty</h2>
      ) : (
        cart.map((item) => (

          <div className="cart-item" key={item.id}>

            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
            />

            {/* Details */}
            <div className="cart-details">

              <h2>{item.name}</h2>

              <p>Price: ₹ {item.price}</p>

              <p>
                Total:
                ₹ {item.price * item.quantity}
              </p>

            </div>

            {/* Quantity Buttons */}
            <div className="qty-section">

              <button
                onClick={() =>
                  decreaseQty(item.id)
                }
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  increaseQty(item.id)
                }
              >
                +
              </button>

            </div>

            {/* Remove Button */}
            <button
              className="remove-btn"
              onClick={() =>
                removeItem(item.id)
              }
            >
              Remove
            </button>

          </div>
        ))
      )}

      {/* Final Total */}

      <h1 className="grand-total">
        Grand Total: ₹ {totalPrice}
      </h1>

    </div>
  );
}

export default Cart;
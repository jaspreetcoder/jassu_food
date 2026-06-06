import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import About from "./pages/About";

function App() {

  // Cart State
  const [cart, setCart] = useState([]);

  // Add To Cart
  const addToCart = (item) => {

    const existingItem = cart.find(
      (cartItem) => cartItem.id === item.id
    );

    // If item already exists -> increase quantity
    if (existingItem) {

      const updatedCart = cart.map((cartItem) =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: cartItem.quantity + 1,
            }
          : cartItem
      );

      setCart(updatedCart);

    } else {

      // First time add
      setCart([
        ...cart,
        {
          ...item,
          quantity: 1,
        },
      ]);

    }
  };

  // Increase Quantity
  const increaseQty = (id) => {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    setCart(updatedCart);
  };

  // Decrease Quantity
  const decreaseQty = (id) => {

    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  // Remove Item
  const removeItem = (id) => {

    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);
  };

  return (
    <div>

      {/* Navbar */}
      <Navbar cartCount={cart.length} />

      {/* Routes */}
      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={
            <Home addToCart={addToCart} />
          }
        />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
            />
          }
        />

        {/* About Page */}
        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </div>
  );
}

export default App;
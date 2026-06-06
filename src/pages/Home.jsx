// Home.jsx

import { useState } from "react";
import Menu from "../components/Menu";

function Home({ addToCart }) {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Delivery",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Order Details Submitted ✅");

    console.log(formData);

    setFormData({
      name: "",
      phone: "",
      service: "Delivery",
      address: "",
    });
  };

  return (
    <div>

      {/* HERO SECTION */}

      <div className="hero">

        <h1>Delicious Food Delivered Fast</h1>

        <p>Order your favorite food online</p>

      </div>

      {/* MENU SECTION */}

      <h1 className="menu-title">Our Menu</h1>

      <Menu addToCart={addToCart} />

      {/* ORDER FORM SECTION */}

      <div className="form-section">

        <h1>Food Order Details</h1>

        <form onSubmit={handleSubmit} className="order-form">

          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Enter Contact Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
          >
            <option>Delivery</option>
            <option>Take Away</option>
            <option>Dine In</option>
          </select>

          <textarea
            name="address"
            placeholder="Enter Address"
            value={formData.address}
            onChange={handleChange}
          ></textarea>

          <button type="submit">
            Submit Order
          </button>

        </form>

      </div>

      {/* CONTACT SECTION */}

      <div className="contact-section">

        <h1>Contact Us</h1>

        <p>📞 +91 9876543210</p>

        <p>📧 foodapp@gmail.com</p>

        <p>📍 Yamunanagar, India</p>

      </div>

    </div>
  );
}

export default Home;
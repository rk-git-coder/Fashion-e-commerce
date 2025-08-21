import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function PaymentPage({ cart, clearCart }) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Calculate subtotal
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePayment = () => {
    setLoading(true);

    // Mock payment simulation
    setTimeout(() => {
      setLoading(false);
      clearCart(); // clear the cart after payment
      alert("✅ Payment Successful! Your order has been placed.");
      navigate("/"); // redirect to homepage after success
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="container">
        <h2>Payment</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Payment Page</h2>
      <p>Total Amount: <strong>₹{subtotal}</strong></p>
      <button className="btn primary" onClick={handlePayment} disabled={loading}>
        {loading ? "Processing Payment..." : "Pay Now"}
      </button>
    </div>
  );
}

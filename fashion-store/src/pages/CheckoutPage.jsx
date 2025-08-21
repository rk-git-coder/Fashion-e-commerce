// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function CheckoutPage({ cart, clearCart, subtotal }) {
//   const [name, setName] = useState("");
//   const [address, setAddress] = useState("");
//   const [card, setCard] = useState("");
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     // Mock payment simulation
//     setTimeout(() => {
//       clearCart();
//       alert("Payment successful — Order placed!");
//       navigate("/");
//     }, 1200);
//   };

//   if (cart.length === 0) {
//     return (
//       <div className="container">
//         <h2>Checkout</h2>
//         <p>Your cart is empty.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="checkout container">
//       <h2>Checkout</h2>
//       <div className="checkout-grid">
//         {/* Checkout form */}
//         <form className="checkout-form" onSubmit={handleSubmit}>
//           <label>
//             Name
//             <input
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </label>

//           <label>
//             Address
//             <textarea
//               value={address}
//               onChange={(e) => setAddress(e.target.value)}
//               required
//             />
//           </label>

//           <label>
//             Card Number (mock)
//             <input
//               value={card}
//               onChange={(e) => setCard(e.target.value)}
//               placeholder="1111 2222 3333 4444"
//               required
//             />
//           </label>

//           <button className="btn primary" type="submit" disabled={loading}>
//             {loading ? "Processing..." : `Pay ₹${subtotal}`}
//           </button>
//         </form>

//         {/* Order summary */}
//         <aside className="order-details">
//           <h3>Order</h3>
//           <ul>
//             {cart.map((item) => (
//               <li key={item.id}>
//                 {item.title} x {item.qty} — ₹{item.price * item.qty}
//               </li>
//             ))}
//           </ul>
//           <p>
//             <strong>Total: ₹{subtotal}</strong>
//           </p>
//         </aside>
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import './PaymentPage.css'; // add this at the top


export default function CheckoutPage() {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePayment = () => {
    // Mock payment - no real transaction
    setOrderPlaced(true);
  };

  return (
    <div className="p-6">
      {!orderPlaced ? (
        <div>
          <h1 className="text-2xl font-bold mb-4">Checkout</h1>

          <form className="space-y-4">
            <div>
              <label className="block">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block">Address</label>
              <input
                type="text"
                placeholder="Enter your address"
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block">Payment Method</label>
              <select className="w-full p-2 border rounded">
                <option>Cash on Delivery</option>
                <option>Credit/Debit Card (Mock)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handlePayment}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Place Order
            </button>
          </form>
        </div>
      ) : (
        <div className="text-center p-6 bg-green-100 rounded">
          <h2 className="text-2xl font-bold text-green-700">🎉 Order Confirmed!</h2>
          <p className="mt-2">Thank you for shopping with us.</p>
          <p className="mt-1">Your order will be delivered soon.</p>
        </div>
      )}
    </div>
  );
}

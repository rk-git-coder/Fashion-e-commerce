// // // src/App.jsx
// import { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Products from "./pages/Products";
// import CartPage from "./pages/CartPage";
// import CheckoutPage from "./pages/CheckoutPage";

// import productsData from "./data/products.js"; // ✅ Ensure this file exists

// function App() {
//   const [cart, setCart] = useState([]);

//   // Add item to cart
//   const addToCart = (product) => {
//     setCart((prevCart) => {
//       const itemExists = prevCart.find((item) => item.id === product.id);
//       if (itemExists) {
//         return prevCart.map((item) =>
//           item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//         );
//       }
//       return [...prevCart, { ...product, qty: 1 }];
//     });
//   };

//   // Remove item from cart
//   const removeFromCart = (id) => {
//     setCart((prevCart) => prevCart.filter((item) => item.id !== id));
//   };

//   // Update quantity in cart
//   const updateQty = (id, qty) => {
//     if (qty <= 0) {
//       removeFromCart(id);
//     } else {
//       setCart((prevCart) =>
//         prevCart.map((item) =>
//           item.id === id ? { ...item, qty: qty } : item
//         )
//       );
//     }
//   };

//   return (
//     <Router>
//       <Navbar cartCount={cart.length} />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route
//           path="/products"
//           element={<Products products={productsData} addToCart={addToCart} />}
//         />
//         <Route
//           path="/cart"
//           element={
//             <CartPage
//               cart={cart}
//               removeFromCart={removeFromCart}
//               updateQty={updateQty}
//             />
//           }
//         />
//         <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage"; // ✅ new import

import productsData from "./data/products.js";

function App() {
  const [cart, setCart] = useState([]);

  // Add item to cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const itemExists = prevCart.find((item) => item.id === product.id);
      if (itemExists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Update quantity in cart
  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === id ? { ...item, qty: qty } : item
        )
      );
    }
  };

  // Clear cart after payment
  const clearCart = () => setCart([]);

  return (
    <Router>
      <Navbar cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={<Products products={productsData} addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              removeFromCart={removeFromCart}
              updateQty={updateQty}
            />
          }
        />
        <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
        <Route
          path="/payment"
          element={<PaymentPage cart={cart} clearCart={clearCart} />}
        />
      </Routes>
    </Router>
  );
}

export default App;

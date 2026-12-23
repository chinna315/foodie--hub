import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";

function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("foodieCart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("foodieCart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (food) => {
    setCart((oldCart) => [...oldCart, food]);
    alert(food.name + " added to cart!");
  };

  const removeFromCart = (index) => {
    setCart((oldCart) =>
      oldCart.filter((_, i) => i !== index)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="logo">🍽️ Foodie Hub</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
          <Link to="/#cart">🛒 Cart ({cart.length})</Link>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              cart={cart}
              removeFromCart={removeFromCart}
              total={total}
            />
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404 - Page Not Found</h1>
              <Link to="/">Go Home</Link>
            </div>
          }
        />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
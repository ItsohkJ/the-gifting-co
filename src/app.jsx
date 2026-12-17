
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Product from "./pages/product.jsx";
import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import Account from "./pages/account.jsx";
import Orders from "./pages/orders.jsx";
import Cart from "./pages/cart.jsx";
import Checkout from "./pages/checkout.jsx";
import OrderSuccess from "./pages/order-success.jsx";
import Wishlist from "./pages/wishlist.jsx";

import { AuthProvider, useAuth } from "./context/authContext.jsx";
import { WishlistProvider } from "./context/wishlistContext.jsx";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  return user ? children : <Navigate to="/login" replace />;
}

// This component changes when the logged-in customer changes.
      function AppContent() {
        const { user } = useAuth();

        const userKey = user?.email
          ? encodeURIComponent(user.email.toLowerCase())
          : "guest";

        return <StoreApp key={userKey} userKey={userKey} />;
      }

function StoreApp({ userKey }) {
  const cartStorageKey = `shoppingCart_${userKey}`;

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem(cartStorageKey);

      if (savedCart !== null) {
        return JSON.parse(savedCart);
      }

      // Migrate the old shared cart once.
      const oldCart = localStorage.getItem("shoppingCart");

      if (oldCart !== null) {
        localStorage.setItem(cartStorageKey, oldCart);
        localStorage.removeItem("shoppingCart");
        return JSON.parse(oldCart);
      }

      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  }, [cart, cartStorageKey]);

  return (
    <WishlistProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login cart={cart} />} />

          <Route path="/signup" element={<Signup cart={cart} />} />

          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <Account cart={cart} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders cart={cart} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/product/:id"
            element={<Product cart={cart} setCart={setCart} />}
          />

          <Route
            path="/"
            element={<Home cart={cart} setCart={setCart} />}
          />

          <Route
            path="/cart"
            element={<Cart cart={cart} setCart={setCart} />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist cart={cart} setCart={setCart} />}
          />

          <Route
            path="/checkout"
            element={<Checkout cart={cart} setCart={setCart} />}
          />

          <Route
            path="/order-success"
            element={<OrderSuccess />}
          />
        </Routes>
      </BrowserRouter>
    </WishlistProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

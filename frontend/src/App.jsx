import { useState, useContext } from "react";
import { Routes, Route } from "react-router-dom";

import { StoreContext } from "./context/StoreContext";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import LoginPopup from "./components/LoginPopup/LoginPopup";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import Contact from "./pages/Contact/Contact";
import Offers from "./pages/Offers/Offers";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Register from "./pages/Register/Register";
import MyOrders from "./pages/MyOrders/MyOrders";
import Product from "./pages/Product/Product";
import Wishlist from "./pages/Wishlist/Wishlist";
import Profile from "./pages/Profile/Profile";
import Testimonials from "./pages/Testimonials/Testimonials";

function App() {

  const [showLogin, setShowLogin] = useState(false);
  const { token } = useContext(StoreContext);

  return (
    <>
      {showLogin && (
        <LoginPopup setShowLogin={setShowLogin} />
      )}

      <Navbar setShowLogin={setShowLogin} />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route
          path="/cart"
          element={
            <ProtectedRoute token={token}>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <ProtectedRoute token={token}>
              <Wishlist />
            </ProtectedRoute>
          }
        />

        <Route
          path="/order"
          element={
            <ProtectedRoute token={token}>
              <PlaceOrder />
            </ProtectedRoute>
          }
        />

        <Route
          path="/myorders"
          element={
            <ProtectedRoute token={token}>
              <MyOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute token={token}>
              <Profile />
            </ProtectedRoute>
          }
        />

      </Routes>

      <Footer />

    </>
  );
}

export default App;
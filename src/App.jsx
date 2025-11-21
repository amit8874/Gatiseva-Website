import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Layout from './component/Layout';
import MainPage from './component/MainDashboard/MainPage';
// import FreshVegitable from './component/Fresh-vegitable/FreshVegitable';
import ProductDetails from './component/Fresh-vegitable/ProductDetails';
import FreshVegitable from './component/Fresh-vegitable/FreshVegitable';
import ProductListing from './component/MainDashboard/ProductListing';
import Login from './component/Auth/Login';
import Register from './component/Auth/Register';
import Cart from './component/Cart/Cart';
import Profile from './component/Profile/Profile';
import Orders from './component/Orders/Orders';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<MainPage />} />
              {/* <Route path="fresh-vegetables" element={<FreshVegitable />} /> */}
              <Route path="/product/:slug" element={<ProductDetails />} />
              <Route path="category/:slug" element={<FreshVegitable />} />
              <Route path="products" element={<ProductListing />} />
              <Route path="cart" element={<Cart />} />
              <Route path="profile" element={<Profile />} />
              <Route path="orders" element={<Orders />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./Component/Layout";
import AdminLogin from "./Component/Auth/AdminLogin";
import Dashboard from "./Component/Dashboard";
import Product from "./Component/Product/Product";
import AddProductForm from "./Component/Product/AddProductForm";
import Store from "./Component/Store/Store";
import AddStoreForm from "./Component/Store/AddStoreForm";
import StoreDetail from "./Component/Store/StoreDetail";
import Slider from "./Component/Content/Slider";
import Category from "./Component/Content/Category";
import User from "./Component/User/User";
import Order from "./Component/Order/Orders";
import OrderTracking from "./Component/Order/OrderTracking";
import WishlistRecords from "./Component/WishlistAndCart/Wishlist";
import CartRecords from "./Component/WishlistAndCart/Cart";
import Report from "./Component/Report/Report";
import ProfileSettings from "./pages/ProfileSettings";
import BulkImageUpload from "./Component/Product/BulkImageUpload";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AnimatedLayout />
      </Router>
    </ThemeProvider>
  );
}

function AnimatedLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user is authenticated
  const token = localStorage.getItem('token');
  const isAuthenticated = !!token;

  // Prevent back button access to admin panel after logout
  React.useEffect(() => {
    const handlePopState = () => {
      if (!localStorage.getItem('token')) {
        window.location.href = '/login';
      }
    };

    window.history.pushState(null, null, location.pathname);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [location.pathname]);

  // Handle authentication redirects
  React.useEffect(() => {
    if (!isAuthenticated && location.pathname !== '/login') {
      navigate('/login');
    } else if (isAuthenticated && location.pathname === '/login') {
      navigate('/');
    }
  }, [isAuthenticated, location.pathname, navigate]);

  // Render based on authentication
  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return (
    <Layout>
      {/* AnimatePresence enables exit animations when route changes */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/login"
            element={<AdminLogin />}
          />
          <Route
            path="/"
            element={<PageWrapper page="dashboard"><Dashboard /></PageWrapper>}
          />
          <Route
            path="/content/slider"
            element={<PageWrapper page="slider"><Slider /></PageWrapper>}
          />
          <Route
            path="/content/category"
            element={<PageWrapper page="category"><Category /></PageWrapper>}
          />
          <Route
            path="/users"
            element={<PageWrapper page="user"><User /></PageWrapper>}
          />
          <Route
            path="/order/orders"
            element={<PageWrapper page="orders"><Order /></PageWrapper>}
          />
          <Route
            path="/order/tracking"
            element={<PageWrapper page="category"><OrderTracking /></PageWrapper>}
          />
          <Route
            path="/wishlist-cart/wishlist"
            element={<PageWrapper page="wishlist"><WishlistRecords /></PageWrapper>}
          />
          <Route
            path="/wishlist-cart/cart"
            element={<PageWrapper page="cart"><CartRecords /></PageWrapper>}
          />
          <Route
            path="/product"
            element={<PageWrapper page="product"><Product /></PageWrapper>}
          />
          <Route
            path="/product/add"
            element={<PageWrapper page="product"><AddProductForm /></PageWrapper>}
          />
          <Route
            path="/bulk-images"
            element={<PageWrapper page="product"><BulkImageUpload /></PageWrapper>}
          />
          <Route
            path="/store"
            element={<PageWrapper page="store"><Store /></PageWrapper>}
          />
          <Route
            path="/store/:id"
            element={<PageWrapper page="store"><StoreDetail /></PageWrapper>}
          />
          <Route
            path="/report"
            element={<PageWrapper page="report"><Report /></PageWrapper>}
          />
          <Route
            path="/profile-settings"
            element={<PageWrapper page="profile"><ProfileSettings /></PageWrapper>}
          />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}

// Animation variants
const pageVariants = {
  dashboard: {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 40 },
  },
  product: {
    initial: { opacity: 0, x: 80 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -80 },
  },
  store: {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  },
};

// Reusable wrapper for each page
const PageWrapper = ({ children, page }) => {
  return (
    <motion.div
      variants={pageVariants[page] || pageVariants.dashboard}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
};

export default App;

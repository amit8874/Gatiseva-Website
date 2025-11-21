import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ShoppingCart, User, Menu, X, Crosshair, Minus, Plus } from 'lucide-react';
import gatisevalogo from "../../assets/images/gatiseva-logo.png";
import LoginModal from './UserModal';
import SearchComponent from './SearchComponent';
import { useCart } from '../../context/CartContext';

const LocationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-start pt-40 pl-100">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-xl z-10">
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Change Location</h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center space-x-4 mb-4">
            <button className="flex items-center justify-center bg-red-600 text-white px-4 py-2 rounded-md flex-1">
              <Crosshair className="w-4 h-4 mr-2" />
              Detect my Location
            </button>
            <div className="flex items-center justify-center w-8 h-8 bg-gray-200 rounded-full text-gray-600 font-semibold text-sm">
              OR
            </div>
            <div className="relative flex-1">

              <input
                type="text"
                placeholder="Search delivery location"
                className="w-full border border-gray-300 rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = () => {
  const navigate = useNavigate();
  const { cart, isCartOpen, toggleCart, closeCart, getCartItemCount, getCartTotal, updateCartItem, removeFromCart } = useCart();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      {/* Desktop Header */}
      <header className="hidden lg:block bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
              <img
                src={gatisevalogo}
                alt="GatiSeva Logo"
                className="w-28 sm:w-32 md:w-40 h-auto object-contain"
              />
            </div>

            {/* Location - Search Bar */}
            <div className="flex flex-1 mx-8 max-w-2xl">
              <div className="flex items-center bg-gray-50 px-4 space-x-2 border border-gray-200 rounded-l-lg cursor-pointer hover:bg-gray-100 transition" onClick={() => setShowLocationModal(true)}>
                <MapPin className="w-6 h-8 text-red-600" />
                <span className="font-semibold text-gray-700">Your Location</span>
              </div>
              <SearchComponent />
            </div>

            {/* Login and Cart */}
            <div className="flex items-center space-x-5 text-gray-600">
              <button
                className="hover:text-red-600 transition p-2"
                onClick={() => setShowLoginModal(true)}
              >
                <User className="w-6 h-6" />
              </button>
              {getCartItemCount() === 0 ? (
                <button className="hover:text-red-600 transition p-2">
                  <ShoppingCart className="w-6 h-6" />
                </button>
              ) : (
                <button
                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-md font-medium transition-all duration-300 transform scale-105 flex items-center space-x-1"
                  onClick={toggleCart}
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span className="text-sm">
                    {getCartItemCount()} item{getCartItemCount() > 1 ? 's' : ''} ₹{getCartTotal()}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <div className="lg:hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-white shadow-sm">
          <button className="p-2">
            <Menu className="w-6 h-6 text-red-600" />
          </button>
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
            <img
              src={gatisevalogo}
              alt="GatiSeva Logo"
              className="w-28 h-auto object-contain"
            />
          </div>
          <button className="p-2">
            <ShoppingCart className="w-6 h-6 text-red-600" />
          </button>
        </div>

        {/* Delivery Address Bar */}
        <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Delivering in 11 minutes</p>
              <p className="text-sm font-medium text-gray-800">Home • Sector 62, Noida</p>
            </div>
            <button
              className="text-red-600 font-medium text-sm"
              onClick={() => setShowLocationModal(true)}
            >
              Change
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 py-3 bg-white">
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <div className="px-3">
              <Search className="w-4 h-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="I'm searching for..."
              className="flex-1 px-2 py-2 text-sm focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
            <button
              className="bg-red-600 px-3 text-white hover:bg-red-700 transition"
              onClick={handleSearch}
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
      <LocationModal
        isOpen={showLocationModal}
        onClose={() => setShowLocationModal(false)}
      />

      {/* Cart Panel */}
      {isCartOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 bg-opacity-50 z-40"
            onClick={closeCart}
          />

          {/* Sliding Panel */}
          <div className="fixed top-0 right-0 h-full w-96 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">My Cart</h2>
                <button
                  onClick={closeCart}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {/* Delivery Info */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600">Delivery in 8 minutes</p>
                  <p className="text-sm text-gray-600">Shipment of {getCartItemCount()} item{getCartItemCount() !== 1 ? 's' : ''}</p>
                </div>

                {/* Cart Items */}
                {cart && cart.items && cart.items.length > 0 ? (
                  cart.items.map((item) => (
                    <div key={item.product._id} className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{item.product.name}</p>
                        <p className="text-xs text-gray-500">{item.product.unit || item.product.weight || '1 kg'}</p>
                        <p className="text-sm font-semibold text-gray-800">₹{item.product.price}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            if (item.quantity > 1) {
                              updateCartItem(item.product._id, item.quantity - 1);
                            } else {
                              removeFromCart(item.product._id);
                            }
                          }}
                          className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateCartItem(item.product._id, item.quantity + 1)}
                          className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <p>Your cart is empty</p>
                  </div>
                )}

                {/* Bill Details */}
                {cart && cart.items && cart.items.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-800 mb-2">Bill details:</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>• Items total</span>
                        <span>₹{getCartTotal()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>• Delivery charge</span>
                        <span>₹25</span>
                      </div>
                      <div className="flex justify-between">
                        <span>• Handling charge</span>
                        <span>₹2</span>
                      </div>
                      <div className="flex justify-between">
                        <span>• Small cart charge</span>
                        <span>₹20</span>
                      </div>
                      <div className="flex justify-between font-semibold text-gray-800 border-t border-gray-200 pt-1">
                        <span>Grand total</span>
                        <span>₹{getCartTotal() + 47}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Cancellation Policy */}
                {cart && cart.items && cart.items.length > 0 && (
                  <div className="mb-4 text-xs text-gray-600">
                    <p className="font-semibold mb-1">Cancellation Policy:</p>
                    <p>Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.</p>
                  </div>
                )}
              </div>

              {/* Bottom */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-gray-800">₹{(cart && cart.items && cart.items.length > 0) ? getCartTotal() + 47 : 0} TOTAL</span>
                </div>
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
                >
                  Login to Proceed →
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Header;

import React, { useState } from 'react';
import { X } from 'lucide-react';
import gatisevalogo from "../../assets/images/gatiseva-logo.png";

const LoginModal = ({ isOpen, onClose }) => {
  const [mobileNumber, setMobileNumber] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur and gray overlay */}
      <div 
        className="absolute inset-0 bg-black/50 bg-opacity-50 backdrop-filter backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden" style={{
        maxHeight: '100%',
        height: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        width: '100%',
        paddingTop: '20px',
        boxSizing: 'border-box',
        alignItems: 'center'
      }}>
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Logo */}
        <img
          src={gatisevalogo}
          alt="GatiSeva Logo"
          className="w-24 h-auto object-contain mb-2"
        />

        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-800">India's last minute app</h2>

        {/* Login/Signup Text */}
        <p className="text-gray-600 mb-6">Login or Sign up</p>

        {/* Mobile Number Input */}
        <div className="w-full px-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="text-gray-700">+91</span>
            </div>
            <input
              type="tel"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Enter mobile number"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
              maxLength="10"
            />
          </div>
        </div>

        {/* Continue Button */}
        <div className="w-full px-6">
          <button
            className={`w-full py-3 rounded-md text-white font-medium ${mobileNumber.length === 10 ? 'bg-red-600 hover:bg-red-700' : 'bg-red-400 cursor-not-allowed'}`}
            disabled={mobileNumber.length !== 10}
          >
            Continue
          </button>
        </div>

        {/* Terms and Conditions */}
        <p className="text-xs text-gray-500 text-center px-6 pb-6">
          By continuing, you agree to our{' '}
          <a href="#" className="text-red-600 hover:underline">Terms of service</a>
          {' '}&{' '}
          <a href="#" className="text-red-600 hover:underline">Privacy policy</a>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
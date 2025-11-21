import React, { useState } from 'react';
import { Menu, Search, Bell, Moon, Sun, User, ShoppingBag, LifeBuoy, LogOut, Settings, X, Check, Ticket, Truck } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import profileImg from "../assets/rspandey.jpg"

const Header = ({ setIsMobileOpen }) => {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  
  // Notification data
  const notifications = [
    { id: 1, title: 'Delivery processing', time: '10 min.', icon: <Truck className="h-4 w-4" /> },
    { id: 2, title: 'Order Complete', time: '1 hr', icon: <Check className="h-4 w-4 text-green-500" /> },
    { id: 3, title: 'Tickets Generated', time: '3 hr', icon: <Ticket className="h-4 w-4 text-blue-500" /> },
    { id: 4, title: 'Delivery Complete', time: '6 hr', icon: <Check className="h-4 w-4 text-green-500" /> },
  ];

  // Animation variants for staggered dropdown
  const dropdownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.12, // each item appears after delay
      },
    },
    exit: {
      opacity: 0,
      y: 10,
      transition: { duration: 0.25, when: "afterChildren" },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <header className="flex items-center justify-between p-[22px_30px] bg-white border-b border-gray-200 shadow-sm sticky top-0 z-20">
      {/* Left Section */}
      <div className="flex items-center">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden p-2 mr-3 text-gray-600 rounded-lg hover:bg-gray-100"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Search Bar */}
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search Fastkart..."
            className="w-80 p-3 pl-4 pr-12 text-sm border border-gray-200 rounded-xl focus:ring-red-500 focus:border-red-500 bg-gray-50"
          />
          <button className="absolute right-0 top-0 h-full w-12 flex items-center justify-center bg-orange-500 text-white rounded-r-xl hover:bg-orange-600">
            <Search className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4 relative">
        {/* Notification */}
        <div 
          className="relative"
          onMouseEnter={() => setIsNotificationOpen(true)}
          onMouseLeave={() => setIsNotificationOpen(false)}
        >
          <button className="p-2 text-gray-500 rounded-full hover:bg-gray-100 relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {/* Notification Dropdown */}
          <AnimatePresence>
            {isNotificationOpen && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute right-0 mt-3 w-80 bg-gradient-to-br from-neutral-400 to-red-300 border border-gray-200 rounded-xl shadow-lg py-2 z-50 origin-top-right"
              >
                <div className="px-4 py-2 border-b border-gray-100 flex justify-between items-center bg-white/30 backdrop-blur-sm">
                  <h3 className="font-medium text-gray-900">Notifications</h3>
                  <button 
                    onClick={() => setIsNotificationOpen(false)}
                    className="text-gray-700 hover:text-gray-900"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <NotificationItem 
                      key={notification.id}
                      icon={notification.icon}
                      title={notification.title}
                      time={notification.time}
                      variants={itemVariants}
                    />
                  ))}
                </div>
                
                <div className="px-4 py-2 border-t border-white/20 bg-white/30 backdrop-blur-sm">
                  <button className="w-full text-center text-sm font-medium text-red-700 hover:text-red-800 py-1">
                    Clear all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dark/Light Mode Toggle */}
        <button 
          onClick={toggleDarkMode}
          className="p-2 text-gray-500 rounded-full hover:bg-gray-100 transition-colors"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? (
            <Sun className="h-5 w-5 text-yellow-500" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* Profile + Dropdown wrapper */}
        <div
          className="relative"
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
        >
          {/* Profile section */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <img
              src={profileImg}
              alt="User Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/40x40/4c4c4c/ffffff?text=EW";
              }}
            />
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-800 leading-none">RS Pandey</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>

          {/* Animated Dropdown */}
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute right-0 mt-3 w-60 bg-gradient-to-br from-neutral-400 to-red-300 border border-gray-200 rounded-xl shadow-lg py-2 z-50 origin-top"
              >
                <DropdownItem 
                  icon={<User className="h-5 w-5" />} 
                  label="User" 
                  variants={itemVariants} 
                  onClick={() => navigate('/users')}
                />
                <DropdownItem 
                  icon={<ShoppingBag className="h-5 w-5" />} 
                  label="Order" 
                  variants={itemVariants} 
                  onClick={() => navigate('/order/orders')}
                />
                <DropdownItem 
                  icon={<LifeBuoy className="h-5 w-5" />} 
                  label="Support Ticket" 
                  variants={itemVariants} 
                />
                <DropdownItem 
                  icon={<Settings className="h-5 w-5" />} 
                  label="Profile Settings" 
                  variants={itemVariants}
                  onClick={() => navigate('/profile-settings')}
                />
                <hr className="my-2 border-gray-100" />
                <DropdownItem
                  icon={<LogOut className="h-5 w-5 text-black" />}
                  label="Logout"
                  isLogout
                  variants={itemVariants}
                  onClick={() => {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login?redirect_url=%2F';
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

// Reusable dropdown item with motion
const DropdownItem = ({ icon, label, isLogout, variants, onClick }) => {
  return (
    <motion.button
      variants={variants}
      onClick={onClick}
      className={`flex items-center w-full px-4 py-2 gap-3 text-sm hover:bg-gray-100 transition-colors ${
        isLogout ? "text-red-600 font-medium" : "text-gray-700"
      }`}
    >
      {icon}
      {label}
    </motion.button>
  );
};

// Notification item component
const NotificationItem = ({ icon, title, time, variants }) => {
  return (
    <motion.div
      variants={variants}
      className="flex items-start px-4 py-3 hover:bg-white/30 transition-colors border-b border-white/20 last:border-0"
    >
      <div className="flex-shrink-0 mt-0.5">
        <div className="h-8 w-8 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center">
          {icon}
        </div>
      </div>
      <div className="ml-3 flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{title}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    </motion.div>
  );
};

export default Header;

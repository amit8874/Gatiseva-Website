import React, { useState, useEffect } from 'react';
import { useTheme } from "../context/ThemeContext";
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { darkMode } = useTheme();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`flex h-screen transition-colors duration-200 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-20 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        ></div>
      )}

      <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      <div className="flex-1 flex flex-col overflow-y-auto">
        <Header setIsMobileOpen={setIsMobileOpen} />

        <main className="flex-1">
          {children}
        </main>

        <footer className="p-5 text-center text-xs text-gray-500 border-t border-gray-200 mt-auto">
          Copyright 2025 © GatiSeva
        </footer>
      </div>
    </div>
  );
};

export default Layout;

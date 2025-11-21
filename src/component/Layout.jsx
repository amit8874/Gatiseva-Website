import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './MainDashboard/Header';
import Footer from './MainDashboard/Footer';

const Layout = () => {
  const location = useLocation();
  const isProductDetails = location.pathname.startsWith('/product-details');
  const isMobile = window.innerWidth < 1024; // lg breakpoint

  const hideHeaderFooter = isProductDetails && isMobile;

  return (
    <div className="min-w-[320px] w-full">
      {!hideHeaderFooter && (
        <section id="header" className="w-full">
          <Header />
        </section>
      )}
      <section id="main" className="w-full pt-45 lg:pt-40">
        <Outlet />
      </section>
      {!hideHeaderFooter && (
        <section id="footer" className="w-full">
          <Footer />
        </section>
      )}
    </div>
  );
};

export default Layout;

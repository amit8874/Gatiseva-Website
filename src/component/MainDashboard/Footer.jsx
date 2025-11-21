import React from 'react';
import { Truck, DollarSign, Percent, Gift, Phone, Mail, MapPin, Facebook, Twitter } from 'lucide-react';
import gatisevalogo from "../../assets/images/gatiseva-logo.png";
import cardsimage from "../../assets/images/payment/1.png";

const BRAND_RED = '#D63031';

const FeatureItem = ({ Icon, text }) => (
  <div className="flex items-center justify-center space-x-2 p-3 sm:p-4 flex-1 border-b sm:border-b-0 sm:border-r last:border-r-0 border-gray-200">
    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-gray-700" />
    <span className="text-gray-700 font-medium text-sm md:text-base text-center sm:text-left">
      {text}
    </span>
  </div>
);

const FooterLink = ({ text }) => (
  <a href="#" className="text-gray-600 hover:text-red-700 text-sm py-1 block transition duration-150 text-center sm:text-left">
    {text}
  </a>
);

const Footer = () => {
  const categories = [
    "Vegetables & Fruit", "Beverages", "Meats & Seafood", "Frozen Foods",
    "Biscuits & Snacks", "Grocery & Staples"
  ];
  const usefulLinks = ["Home", "Shop", "About Us", "Blog", "Contact Us"];
  const helpCenter = ["Your Order", "Your Account", "Track Order", "Your Wishlist", "Search", "FAQ"];

  const Logo = () => (
    <div className="flex flex-col items-center sm:items-start space-y-3 text-center sm:text-left">
      <div className="w-36 sm:w-40">
        <img src={gatisevalogo} alt="GatiSeva logo" />
      </div>

      <p className="text-gray-700 text-sm leading-relaxed">
        Gati Seva Pvt. Ltd., VR Group का <br /> सबसे नया और innovative venture है, <br /> जिसकी स्थापना साल 2024 में की गई थी| <br /> यह एक modern grocery mall और <br /> retail service platform है जो पूरे भारत में <br /> लोगों के daily life को आसान बनाने के <br /> मिशन के साथ शुरू हुआ है।
      </p>

      <div className="mt-4 space-y-1">
        <div className="flex items-start justify-center sm:justify-start text-gray-700">
          <MapPin className="w-4 h-4 mr-2 mt-1" />
          <p className="text-sm">F-21, Kantipuram Phase-1, Dewa Road, Chinhat, Lucknow-226028</p>
        </div>
        <div className="flex items-center justify-center sm:justify-start text-gray-700">
          <Mail className="w-4 h-4 mr-2" />
          <p>info@gatiseva.com</p>
        </div>
      </div>
    </div>
  );

  return (
    <footer className="bg-gray-100 font-inter py-10 sm:py-12 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* 1️⃣ Top Feature Section */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-between text-center sm:text-left divide-y sm:divide-y-0 sm:divide-x divide-gray-200 border-b border-gray-200">
          <FeatureItem Icon={Gift} text="Every Fresh Products" />
          <FeatureItem Icon={Truck} text="Free Delivery For Order Over ₹50" />
          <FeatureItem Icon={Percent} text="Daily Mega Discounts" />
          <FeatureItem Icon={DollarSign} text="Best Price On The Market" />
        </div>

        {/* 2️⃣ Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10">
          
          {/* Logo & About */}
          <Logo />

          {/* Categories */}
          <div>
            <h5 className="text-xl font-semibold text-gray-800 mb-3 text-center sm:text-left">Categories</h5>
            <nav className="space-y-1">
              {categories.map((cat, i) => <FooterLink key={i} text={cat} />)}
            </nav>
          </div>

          {/* Useful Links */}
          <div>
            <h5 className="text-xl font-semibold text-gray-800 mb-3 text-center sm:text-left">Useful Links</h5>
            <nav className="space-y-1">
              {usefulLinks.map((link, i) => <FooterLink key={i} text={link} />)}
            </nav>
          </div>

          {/* Help Center + Contact */}
          <div className="space-y-8">
            <div>
              <h5 className="text-xl font-semibold text-gray-800 mb-3 text-center sm:text-left">Help Center</h5>
              <nav className="space-y-1">
                {helpCenter.map((link, i) => <FooterLink key={i} text={link} />)}
              </nav>
            </div>

            <div className="text-center sm:text-left">
              <h5 className="text-xl font-semibold text-gray-800 mb-3">Contact Us</h5>
              <div className="space-y-2 text-sm">
                <p className="text-gray-600 font-medium">Hotline 24/7</p>
                <div className="flex items-center justify-center sm:justify-start text-gray-800 font-bold">
                  <Phone className="w-4 h-4 mr-2" style={{ color: BRAND_RED }} />
                  +91 9307911056
                </div>
                <p className="text-gray-600 font-medium pt-2">Email Address:</p>
                <div className="flex items-center justify-center sm:justify-start text-gray-800 font-bold">
                  <Mail className="w-4 h-4 mr-2" style={{ color: BRAND_RED }} />
                  info@gatiseva.com
                </div>
              </div>
            </div>

            {/* Download App */}
            <div className="text-center sm:text-left">
              <p className="text-gray-800 font-medium mb-2">Download App :</p>
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-3">
                <a href="#">
                  <img
                    src="https://themes.pixelstrap.com/fastkart/assets/images/playstore.svg"
                    alt="Get it on Google Play"
                    className="h-[60px] w-[140px]"
                  />
                </a>
                <a href="#">
                  <img
                    src="https://themes.pixelstrap.com/fastkart/assets/images/playstore.svg"
                    alt="Download on the App Store"
                    className="h-[60px] w-[140px]"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3️⃣ Bottom Section */}
        <div className="border-t border-gray-200 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600 text-center sm:text-left">
          <div>©2025 GatiSeva All rights reserved</div>
          <div><img src={cardsimage} alt="Payment Methods" className="w-40" /></div>
          <div className="flex items-center justify-center sm:justify-end space-x-3">
            <span className="font-medium text-gray-700">Stay connected:</span>
            <Facebook className="w-5 h-5 hover:text-blue-600 cursor-pointer" />
            <Twitter className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

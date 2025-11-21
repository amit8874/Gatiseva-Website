import React, { useState, useEffect } from 'react';
 import { useNavigate } from "react-router-dom";
import { Search, MapPin, ArrowRight,  Sparkles, } from 'lucide-react';
import { productAPI, categoryAPI } from '../../services/api';
import coverimg1 from "../../assets/images/vegetable/banner/1.jpg"
import nutcollectionimg from "../../assets/images/vegetable/banner/2.jpg";
import healthyfoodimg from "../../assets/images/vegetable/banner/3.jpg";
import bottomimage1 from "../../assets/images/vegetable/banner/4.png";
import bottomimage2 from "../../assets/images/vegetable/banner/5.jpg";
import bottomimage3 from "../../assets/images/vegetable/banner/6.jpg";
import bottomimage4 from "../../assets/images/vegetable/banner/7.png";


// Mock data for the navigation and promotional sections
const promoCards = [
  { title: 'Hot Deals on New Items', subtitle: 'Daily Essentials Eggs & Dairy', discount: '5% OFF', bgImage: bottomimage1, category: 'Dairy, Bread & Eggs' },
  { title: 'Buy More & Save More', subtitle: 'Fresh Vegetables', discount: '5% OFF', bgImage: bottomimage2, category: 'Vegetables & Fruits' },
  { title: 'Organic Meat Prepared', subtitle: 'Delivered to Your Home', discount: '5% OFF', bgImage: bottomimage3, category: 'Chicken, Meat & Fish' },
  { title: 'Buy More & Save More', subtitle: 'Nuts & Snacks', discount: '5% OFF', bgImage: bottomimage4, category: 'Organic & Gourmet' },
];

// Helper component for the Shop Now button
const ShopNowButton = ({ text = 'Shop Now', onClick }) => (
  <button
    onClick={onClick}
    className="bg-red-600 text-white font-semibold py-3 px-6 rounded-lg text-sm transition duration-300 hover:bg-red-700 flex items-center shadow-lg hover:shadow-xl"
  >
    {text} <ArrowRight className="ml-2 w-4 h-4" />
  </button>
);

// Helper component for the Nut/Healthy Food cards
const SidebarCard = ({ title, subtitle, discount, image, isHighlighted, onShopNowClick, onCardClick }) => {
  return (
    <div
      className={`flex flex-col p-6 h-70 w-full rounded-xl overflow-hidden cursor-pointer
        ${isHighlighted ? 'bg-orange-50' : 'bg-gray-100'}`}
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      onClick={onCardClick}
    >
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          {discount && (
            <div className="mt-9 flex items-baseline">
              <span className="text-red-600 font-extrabold text-4xl leading-none">
                {discount.split(" ")[0]}
              </span>
              <span className="text-gray-800 text-sm font-semibold ml-1">OFF</span>
            </div>
          )}
          <h3
            className={`text-2xl font-bold ${isHighlighted ? 'text-red-600' : 'text-gray-800'
              } mb-5 mt-5`}>
            {title}
          </h3>
          <p className="text-sm text-gray-600 mb-5">{subtitle}</p>
          <button
            onClick={onShopNowClick}
            className="text-lg text-gray-800 font-semibold flex items-center mt-2 cursor-pointer hover:text-red-600 transition"
          >
            Shop Now <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Application Component
const Main = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleShopNowClick = async () => {
    try {
      // Fetch fresh data from backend
      await productAPI.getAllProducts();
      await categoryAPI.getAllCategories();
      navigate('/products'); // Navigate to general products page
    } catch (error) {
      console.error('Error fetching data:', error);
      navigate('/products'); // Navigate anyway
    }
  };

  const handleNutCollectionClick = async () => {
    try {
      // Fetch fresh data from backend
      await productAPI.getProductsByCategoryName('nuts');
      await categoryAPI.getAllCategories();
      navigate('/category/nuts'); // Navigate to nuts category
    } catch (error) {
      console.error('Error fetching data:', error);
      navigate('/category/nuts'); // Navigate anyway
    }
  };

  const handleHealthyFoodClick = async () => {
    try {
      // Fetch fresh data from backend
      await productAPI.getProductsByCategoryName('healthy-food');
      await categoryAPI.getAllCategories();
      navigate('/category/healthy-food'); // Navigate to healthy food category
    } catch (error) {
      console.error('Error fetching data:', error);
      navigate('/category/healthy-food'); // Navigate anyway
    }
  };

  const handlePromoCardClick = async (category) => {
    try {
      // Fetch fresh data from backend
      await productAPI.getProductsByCategoryName(category);
      await categoryAPI.getAllCategories();
      navigate(`/category/${category}`); // Navigate to specific category
    } catch (error) {
      console.error('Error fetching data:', error);
      navigate(`/category/${category}`); // Navigate anyway
    }
  };

  const handleMainBannerClick = async () => {
    try {
      // Fetch fresh data from backend for main banner
      await productAPI.getAllProducts();
      await categoryAPI.getAllCategories();
      navigate('/products');
    } catch (error) {
      console.error('Error fetching data:', error);
      navigate('/products');
    }
  };

  const handleSidebarCardClick = async (cardType) => {
    if (cardType === 'nuts') {
      await handleNutCollectionClick();
    } else if (cardType === 'healthy-food') {
      await handleHealthyFoodClick();
    }
  };

  return (
    <div className=" font-sans">
      {/* Mobile Menu (Conditionally Rendered) */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-30 left-0 right-0 bg-white shadow-xl p-4 z-10 border-t border-gray-200">
          <div className="flex flex-col space-y-3">
            <div className="border border-gray-200 rounded-lg overflow-hidden flex">
              <input
                type="text"
                placeholder="I'm searching for..."
                className="flex-1 px-4 py-2 text-sm focus:outline-none"
              />
              <button className="bg-red-600 px-4 text-white">
                <Search className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center space-x-2 text-sm font-semibold text-gray-700 p-2 bg-gray-50 rounded-lg">
              <MapPin className="w-4 h-4 text-red-600" />
              <span>Your Location</span>
            </div>
            {navLinks.map((link) => (
              <a key={link} href="#" className="py-2 text-gray-700 hover:text-red-600 border-b border-gray-100 text-sm">
                {link}
              </a>
            ))}
            <div className="flex items-center space-x-2 text-red-600 font-bold pt-2">
              <Sparkles className="w-4 h-4 fill-red-600 text-white" />
              <span>Deal Today</span>
            </div>
          </div>
        </div>
      )}

      {/* 4. Main Content Area */}
      <main className="px-0 sm:px-6 lg:px-8 mt-6 mb-12">
  {/* Use responsive flex to stack on mobile */}
  <div className="flex flex-col lg:flex-row mx-auto gap-7 max-w-[1400px] w-full">

    {/* Left/Center Banner Section */}
    <div
      className="w-full lg:w-[75%] overflow-hidden p-6 sm:p-12 relative rounded-xl cursor-pointer"
      style={{
        backgroundImage: `url(${coverimg1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
      onClick={handleMainBannerClick}
    >
      <div className="grid grid-cols-1 items-center relative z-10">
        <div className="w-full">
          <p className="text-red-600 text-sm font-semibold mb-4 flex items-center space-x-2 mt-10 sm:mt-20">
            <span>Exclusive offer</span>
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">30% OFF</span>
          </p>
          <h1 className="text-2xl sm:text-5xl font-extrabold text-black leading-tight mb-4">
            STAY HOME & <br /> DELIVERED YOUR <br />
            <span className="text-red-600">DAILY NEEDS</span>
          </h1>
          <p className="text-black mb-8 sm:mb-10 max-w-sm">
            Vegetables contain many vitamins and minerals that are good for your health.
          </p>
          <ShopNowButton onClick={handleShopNowClick} />
        </div>
      </div>
    </div>

    {/* Right Sidebar Cards */}
    <div className="lg:w-[25%] w-full space-y-6 mt-6 lg:mt-0">
      <SidebarCard
        title="Nut Collection"
        subtitle={
          <>
            We deliver organic <br /> vegetables & fruits
          </>
        }
        discount="45% OFF"
        image={nutcollectionimg}
        onShopNowClick={handleNutCollectionClick}
        onCardClick={() => handleSidebarCardClick('nuts')}
      />
      <SidebarCard
        title="Healthy Food"
        subtitle={
          <>
            Start your daily shopping <br /> with some Organic food
          </>
        }
        discount={null}
        image={healthyfoodimg}
        isHighlighted={true}
        onShopNowClick={handleHealthyFoodClick}
        onCardClick={() => handleSidebarCardClick('healthy-food')}
      />
    </div>
  </div>

  {/* Bottom Promo Card Row */}
  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mx-auto max-w-[1400px]">
    {promoCards.map((card, index) => (
      <div
        key={index}
        className="relative rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-56 sm:h-48 cursor-pointer"
        style={{
          backgroundImage: `url(${card.bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        onClick={() => handlePromoCardClick(card.category)}
      >
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4/5 h-2/5 bg-white/40 backdrop-blur-sm rounded-r-full"></div>

        <div className="relative z-10 p-5">
          <span className="text-red-500 text-sm font-semibold">{card.discount}</span>
          <h3 className="text-lg font-bold text-gray-900 mt-1 leading-snug">{card.title}</h3>
          <p className="text-sm text-gray-500">{card.subtitle}</p>
        </div>

        <div className="absolute bottom-0 right-0 w-full flex justify-center">
          <button
            onClick={() => handlePromoCardClick(card.category)}
            className="w-[120px] sm:w-[145px] h-[60px] sm:h-[70px] bg-red-600 rounded-t-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm shadow-md hover:bg-red-700 transition duration-150"
          >
            Shop Now <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    ))}
  </div>
</main>

    </div>
  );
};

export default Main;
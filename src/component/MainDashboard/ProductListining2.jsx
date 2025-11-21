import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI, categoryAPI } from '../../services/api';
import cashbackimage from "../../assets/images/vegetable/banner/15.png";
import seafoodimge from "../../assets/images/vegetable/banner/8.jpg";
import orangejuiceimage from "../../assets/images/vegetable/banner/12.jpg"
import softdrinkimage from "../../assets/images/vegetable/banner/13.jpg"
import vegitableBannerimage from "../../assets/images/vegetable/banner/11.jpg"
import summerimage from "../../assets/images/vegetable/banner/14.jpg"
import featureBlogimage from "../../assets/images/vegetable/blog/1.jpg";
import featureBlogimage2 from "../../assets/images/vegetable/blog/2.jpg";
import newsLetterimage from "../../assets/images/News.webp"
// --- Utility Components & Data ---

const mockBlogPosts = [
  { id: 1, date: "20 March, 2022", title: "Fresh Vegetable Online", image: featureBlogimage },
  { id: 2, date: "10 April, 2022", title: "Fresh Combo Fruit", image: featureBlogimage2 },
];

// Reusable SVG for "Shop Now" arrow
const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);



// --- UPDATED TopOfferBanner Component (Cashback Banner) ---
const TopOfferBanner = () => {
  const navigate = useNavigate();

  const handleBannerClick = async () => {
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

  return (
    <div
      className="py-8 md:py-12 w-full lg:w-[880px] lg:ml-auto lg:mr-0 max-w-6xl h-auto lg:h-35 rounded-lg shadow-2xl relative overflow-hidden bg-cover bg-center flex flex-col items-center justify-center text-center cursor-pointer"
      style={{
        backgroundImage: `url(${cashbackimage})`,
        backgroundColor: '#243537', // fallback color
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '120px'
      }}
      onClick={handleBannerClick}
    >
      {/* Overlay (optional, improves text contrast) */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
        <div className="text-white text-lg md:text-2xl font-bold tracking-wide">
          Get $3 Cashback! Min Order of $30
        </div>

        <button
          className="bg-green-700 text-white font-bold px-4 py-2 rounded-md text-sm shadow-lg hover:bg-green-600 transition"
          onClick={(e) => {
            e.stopPropagation();
            handleBannerClick();
          }}
        >
          Use Code : GROCERY1920
        </button>
      </div>
    </div>
  );
};


const SeafoodBanner = () => (
  <div className="bg-white relative -mt-49 w-[80%]">
    {/* Background Image of Salmon */}
    <img
      src={seafoodimge}
      alt="Seafood products"
      className="w-full h-full  rounded-xl"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}
      onError={(e) => e.target.src = 'https://placehold.co/400x400/f5f5f5/333?text=Salmon+Placeholder'}
    />
    {/* Content Overlay */}
    <div className="absolute top-0 left-0 p-8 pt-9 -mt-1">
      <h3 className="text-yellow-400 font-bold">Seafood</h3>
      <h2 className="text-2xl ">
        <span className="text-red-500 text-2xl font-bold">FRESHES</span> <br />
        <span className="text-gray-800 text-3xl">PRODUCTS</span> <br />
        <span className="text-gray-800">every hour</span>
      </h2>
      <button className="mt-4 flex items-center bg-red-500 text-white text-sm px-5 py-2.5 shadow-lg hover:bg-red-600 transition">
        Shop Now <ArrowRight />
      </button>
    </div>
  </div>
);


const MainBanners = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {/* Center Banner 1: Orange Juice */}
    <div className="col-span-2 bg-white  p-8 relative overflow-hidden flex flex-col justify-center -ml-20 mr-10 h-[250px]">
      <div className="absolute inset-0 bg-yellow-50 opacity-50"></div>
      <img src={orangejuiceimage} alt="Orange Juice" className="absolute right-0 bottom-0 h-full w-full w-2/3  z-10" onError={(e) => e.target.src = 'https://placehold.co/600x400/ff9900/white?text=Orange+Juice+Mockup'} />
      <div className="relative z-20 max-w-xs">
        <h3 className="text-red-500 text-3xl my-3 font-semibold tracking-widest italic">
          Get Ready To
        </h3>
        <h2 className="text-3xl font-medium leading-tight text-gray-800">
          TAKE ON THE DAY!
        </h2>
        <p className="text-sm text-gray-600 mt-3 hidden md:block">
          In publishing and graphic design, Lorem Ipsum is a placeholder text commonly used to demonstrate.
        </p>
        <button className="mt-4 flex items-center bg-red-500 text-white text-sm px-5 py-2.5 shadow-lg hover:bg-red-400 transition">
          Shop Now <ArrowRight />
        </button>
      </div>
    </div>

    {/* Right Banner 2: Soft Drinks */}
    <div className="col-span-1 bg-white rounded-xl shadow-lg p-6 relative overflow-hidden flex items-center justify-end w-[115%] -ml-10">
      <div className="absolute inset-0 bg-green-50 opacity-50"></div>
      <img src={softdrinkimage} alt="Soft Drinks" className="absolute left-0 h-full w-full object-fit object-left z-10" onError={(e) => e.target.src = 'https://placehold.co/400x400/90ee90/333?text=Soft+Drinks+Mockup'} />
      <div className="relative z-20 ">
        <div className="text-4xl italic text-red-500 mr-25">20% OFF</div>
        <p className="text-red-600 font-medium text-2xl leading-none mt-1">SUMMARY</p>
        <p className="text-gray-800 text-3xl leading-none">Product</p>
      </div>
    </div>
  </div>
);

const VegetableBanner = () => (
  <div className="bg-white rounded-xl shadow-lg relative h-[850px] overflow-hidden p-6 w-[320px] -mt-20">
    {/* Background Image of Vegetables */}
    <img
      src={vegitableBannerimage}
      alt="Organic Vegetables"
      className="absolute bottom-0 right-0 w-full h-full object-cover rounded-xl"
      onError={(e) => e.target.src = 'https://placehold.co/400x500/f5f5f5/333?text=Vegetables+Placeholder'}
    />
    {/* Content Overlay */}
    <div className="relative z-10">
      <h3 className="text-orange-400 text-lg ">Organic</h3>
      <h2 className="text-4xl font-bold leading-snug mt-1 text-red-500">
        FRESH
      </h2>
      <h2 className='text-4xl '>VEGETABLES</h2>
      <p className="text-sm text-gray-600 mt-3">Super Offer to 50% Off</p>
      <button className="mt-4 flex items-center bg-red-400 text-white text-sm px-5 py-2.5 hover:bg-red-600 transition">
        Shop Now <ArrowRight />
      </button>
    </div>
  </div>
);

const BestSellerSection = ({ products, loading, onProductClick }) => {
  if (loading) {
    return (
      <div className="lg:-mt-35 mt-10">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-800 text-center lg:text-left lg:ml-88">
          Our Best Seller
        </h2>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
        </div>
      </div>
    );
  }

  if (!products || !Array.isArray(products) || products.length === 0) {
    return (
      <div className="lg:-mt-35 mt-10">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-800 text-center lg:text-left lg:ml-88">
          Our Best Seller
        </h2>
        <p className="text-gray-500 mt-4 lg:mt-9 mb-8 text-center lg:text-left lg:ml-88">
          No products available at the moment.
        </p>
      </div>
    );
  }

  // 3 columns with products stacked vertically for desktop, 1 column for mobile
  const columns = [
    products.slice(0, 4),
    products.slice(4, 8),
    products.slice(8, 12),
  ];

  return (
    <div className="lg:-mt-35 mt-10">
      <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-800 text-center lg:text-left lg:ml-88">
        Our Best Seller
      </h2>
      <p className="text-gray-500 mt-4 lg:mt-9 mb-8 text-center lg:text-left lg:ml-88">
        A virtual assistant collects the products from your list
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-14">
        {/* Left Side: Vegetable Banner - Hidden on mobile */}
        <div className="lg:col-span-4 hidden lg:block">
          <VegetableBanner />
        </div>

        {/* Right Side: Product Columns */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 w-full lg:w-[870px] h-auto lg:h-[560px]">
          {columns.map((col, colIndex) => (
            <div
              key={colIndex}
              className="border border-gray-200  shadow-sm bg-white "
            >
              {col.map((product, index) => (
                <div
                  key={product._id}
                  className={`flex items-center px-5 py-10 group transition-all duration-300 hover:bg-gray-50 cursor-pointer${index !== col.length - 1
                    ? "border-b border-dotted border-gray-200"
                    : ""
                    }`}
                  onClick={() => onProductClick(product._id)}
                >
                  {/* Left Side: Image */}
                  <img
                    src={product.images && product.images.length > 0 ? product.images[0]?.url : "https://placehold.co/80x80/ccc/white?text=Product"}
                    alt={product.name}
                    className="w-20 h-18 object-contain mr-3 transition-transform duration-300 group-hover:scale-125 group-hover:-translate-y-1"
                    onError={(e) =>
                    (e.target.src =
                      "https://placehold.co/80x80/ccc/white?text=Product")
                    }
                  />
                  {/* Right Side: Text */}
                  <div className="flex flex-col text-left ml-8">
                    <p className="text-gray-700  font-medium leading-tight truncate w-32 group-hover:text-red-500">
                      {product.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {product.weight || product.unit}
                    </p>
                    <p className="text-red-500 font-semibold text-sm mt-2">
                      ₹{product.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ))}
          <div className="md:col-span-3 relative hidden lg:block">
            <img
              src={summerimage}
              alt="Large blog post"
              className="mt-3 w-full h-auto rounded-xl"
              onError={(e) =>
              (e.target.src =
                "https://placehold.co/800x300/f5f5f5/333?text=Large+Blog+Post+Image+Mockup")
              }
            />

            {/* Overlay Text & Button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <p className="text-red-500 text-lg tracking-widest">S U M M E R</p>
              <h2 className="text-gray-700 font-bold text-5xl leading-snug">VEGETABLE</h2>
              <p className="text-gray-500 text-sm mt-1">Save up to 5% OFF</p>
              <button className="mt-3 bg-red-400 text-white text-sm font-medium px-5 py-2  hover:bg-red-500 transition">
                Shop Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const TrendingBlogSection = ({ products, loading, onProductClick }) => (
  <div className="grid grid-cols-1 lg:grid-cols-14 gap-6 lg:gap-10 mt-10 h-auto lg:h-145">
    {/* Left Column: Trending Products */}
    <div className="lg:col-span-4 bg-gray-50 p-6 rounded-xl shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-red-500 inline-block pb-1">
        Trending Products
      </h2>

      <div className="space-y-12 mt-6">
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-red-600"></div>
          </div>
        ) : !products || !Array.isArray(products) || products.length === 0 ? (
          <p className="text-gray-500 text-sm">No trending products available at the moment.</p>
        ) : (
          products.map((product) => (
            <div
              key={product._id}
              className="flex items-start gap-4 border-b border-dashed border-gray-200 pb-5 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => onProductClick(product._id)}
            >
              <img
                src={product.images && product.images.length > 0 ? product.images[0]?.url : "https://placehold.co/60x60/ccc/white?text=Img"}
                alt={product.name}
                className="w-16 h-16 object-contain flex-shrink-0"
                onError={(e) =>
                  (e.target.src = "https://placehold.co/60x60/ccc/white?text=Img")
                }
              />

              <div className="flex flex-col">
                <p className="text-gray-700 font-medium text-sm leading-tight line-clamp-2 break-words max-w-[130px]">
                  {product.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {product.weight || product.unit}
                </p>
                <p className="text-red-500 font-semibold text-sm mt-1">
                  ₹{product.price}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>

    {/* Right Column: Featured Blog */}
    <div className="lg:col-span-8 mt-30">
      <h2 className="text-2xl font-extrabold text-gray-800 mb-3 flex items-center gap-3">
        Featured Blog
        <span className="w-12 h-[2px] bg-red-500 inline-block"></span>
      </h2>
      <p className="text-gray-500 text-sm mb-8">
        A virtual assistant collects the products from your list
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 w-full lg:w-[850px] h-auto lg:h-[400px]">
        {mockBlogPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-80 object-cover"
              onError={(e) =>
              (e.target.src =
                "https://placehold.co/300x200/ccc/white?text=Blog+Image")
              }
            />
            <div className="p-4">
              <p className="text-gray-600 font-bold text-sm">{post.date}</p>
              <h3 className="text-gray-800 font-semibold text-lg mt-1 hover:text-red-500 transition-colors">
                {post.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);


const NewsletterBanner = () => (
  <div className="mt-8 mb-8 lg:mt-12 lg:mb-12 rounded-xl p-6 md:p-10 relative overflow-hidden text-white mx-auto w-full lg:max-w-7xl shadow-2xl">
    {/* Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${newsLetterimage})` }}
    ></div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center relative z-10 h-auto lg:h-40 text-center md:text-left">
      {/* Left Content */}
      <div className="lg:col-span-2 flex flex-col items-center md:items-start">
        <h2 className="text-2xl md:text-3xl font-bold leading-snug md:-mt-4">
          Join Our Newsletter And Get...
        </h2>
        <p className="text-orange-500 text-base md:text-lg mt-1">
          $20 discount for your first order
        </p>

        {/* Subscription Form */}
        <div className="flex flex-col sm:flex-row mt-6 max-w-md w-full justify-center md:justify-start">
          <input
            type="email"
            placeholder="Enter Your Email"
            className="w-full text-black bg-amber-50 py-3 pl-4 sm:pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-t-md sm:rounded-l-md sm:rounded-t-none"
          />
          <button className="bg-red-500 text-white font-semibold px-5 py-3 sm:py-0 rounded-b-md sm:rounded-l-none sm:rounded-r-lg shadow-lg hover:bg-red-600 transition text-sm flex items-center justify-center gap-2">
            Subscribe <ArrowRight />
          </button>
        </div>
      </div>

      {/* Right Illustration (hidden on mobile) */}
      <div className="hidden lg:flex justify-end">
        {/* Add image or vector later if needed */}
      </div>
    </div>
  </div>
);

const ProductListing2 = () => {
  const navigate = useNavigate();
  const [bestSellers, setBestSellers] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch all products from database
        const allProductsResponse = await productAPI.getAllProducts();

        console.log("API Response:", allProductsResponse.data);

        if (allProductsResponse.data.success) {
          const allProducts = allProductsResponse.data.data.products;  // ✅ FIXED

          setBestSellers(allProducts.slice(0, 12));
          setTrendingProducts(allProducts.slice(12, 16));
        }

      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

  }, []);

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="min-h-screen bg-white font-sans pb-16">
      <div className="max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Cashback Banner - Visible on all screen sizes */}
        <div className="w-full mb-8 lg:mb-12 flex justify-end">
          <TopOfferBanner />
        </div>

        {/* --- Top Banners Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Col 1-4: Seafood Banner - Hidden on mobile */}
          <div className="hidden lg:block lg:col-span-4 h-[450px]">
            <SeafoodBanner />
          </div>

          {/* Col 5-12: Main Banners */}
          <div className="lg:col-span-8 h-auto lg:h-[450px]">
            <div className="lg:block w-full lg:mt-0 mt-6 mr-4 lg:mr-0">
              <MainBanners />
            </div>
          </div>
        </div>

        {/* --- Best Seller Section --- */}
        <BestSellerSection products={bestSellers} loading={loading} onProductClick={handleProductClick} />

        {/* --- Trending Products & Featured Blog Section --- */}
        <div className="w-full mt-6">
          <TrendingBlogSection products={trendingProducts} loading={loading} onProductClick={handleProductClick} />
        </div>

        {/* --- Newsletter Banner --- */}
        <div className="w-full mt-6">
          <NewsletterBanner />
        </div>
      </div>
    </div>
  );
};

export default ProductListing2;
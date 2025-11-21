import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productAPI, subcategoryAPI, categoryAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { Plus, Minus } from 'lucide-react';

// --- COMPONENTS ---

const ProductCard = ({ product, onCardClick }) => {
  const navigate = useNavigate();
  const { addItem, updateQty, getItemQuantity } = useCart();
  const [quantity, setQuantity] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Sync quantity with cart context
  useEffect(() => {
    const cartQty = getItemQuantity(product._id);
    setQuantity(cartQty);
  }, [product._id, getItemQuantity]);

  const handleCardClick = () => {
    navigate(`/product/${product._id || product.id}`);
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    setIsAnimating(true);
    const result = await addItem(product._id, 1);
    if (result.success) {
      setQuantity(prev => prev + 1);
    } else {
      alert(result.message);
    }
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleIncrement = async (e) => {
    e.stopPropagation();
    const newQty = quantity + 1;
    setQuantity(newQty);
    await updateQty(product._id, newQty);
  };

  const handleDecrement = async (e) => {
    e.stopPropagation();
    const newQty = quantity - 1;
    if (newQty <= 0) {
      setQuantity(0);
      await updateQty(product._id, 0);
    } else {
      setQuantity(newQty);
      await updateQty(product._id, newQty);
    }
  };

  const discount = product.originalPrice && product.price ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div
      className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm flex flex-col h-full relative cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-sm z-10">
          {discount}% OFF
        </div>
      )}

      <div className="p-4 flex flex-col items-center">
        {/* Product Image and Delivery Time */}
        <div className="relative mb-2">
          <img
            src={product.images?.[0]?.url || product.imageUrl || 'https://placehold.co/150x150/96c73c/fff?text=Veg'}
            alt={product.name}
            className="w-32 h-32 object-contain rounded-lg"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/150x150/96c73c/fff?text=Veg' }}
          />
          {/* Delivery Time Badge */}
          <div className="absolute bottom-0 right-0 bg-white border border-gray-200 text-xs text-green-600 font-bold px-1 py-0.5 rounded-md shadow-md transform translate-x-1 translate-y-2">
            8 MINS
          </div>
        </div>

        {/* Product Details */}
        <div className="w-full text-center px-2">
          <p className="text-sm text-gray-700 font-medium h-10 overflow-hidden line-clamp-2">{product.name}</p>
          <p className="text-xs text-gray-500 mt-1">{product.unit || product.weight || '1 kg'}</p>
        </div>
      </div>

      {/* Price and Add Button Section */}
      <div className="mt-auto p-4 pt-0 flex justify-between items-center w-full">
        <div className="flex flex-col items-start">
          <p className="text-sm font-semibold text-gray-900">
            ₹{product.price || product.currentPrice}
          </p>
          {product.originalPrice && product.originalPrice > product.price && (
            <p className="text-xs text-gray-400 line-through">
              ₹{product.originalPrice}
            </p>
          )}
        </div>

        {/* Cart Controls */}
        <div className="flex items-center">
          {quantity === 0 ? (
            <button
              onClick={handleAddToCart}
              className="text-sm font-semibold rounded-md py-2 px-3 transition duration-150 bg-white text-green-600 border border-green-600 hover:bg-green-50"
              disabled={isAnimating}
            >
              ADD
            </button>
          ) : (
            <div className="text-sm font-semibold rounded-md py-2 px-3 flex items-center justify-center bg-green-600 shadow-lg animate-in slide-in-from-right-2 duration-200">
              <button
                onClick={handleDecrement}
                className="text-white hover:bg-green-700 px-1 py-1 transition-colors duration-100 active:scale-95 flex-1"
              >
                <Minus size={12} />
              </button>
              <span className="text-white font-medium text-xs px-0.5 py-1 min-w-[16px] text-center bg-green-700 flex-1">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="text-white hover:bg-green-700 px-1 py-1 transition-colors duration-100 active:scale-95 flex-1"
              >
                <Plus size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Updated SubcategorySidebar with scrolling and limited height
const SubcategorySidebar = ({ mode, categories, subcategories, activeSubcategory, onCategoryClick, onSubcategoryClick, onBackToCategories }) => (
    // Outer container: hides scrollbar
    <div className="w-full bg-white shadow-lg md:shadow-xl rounded-none md:rounded-xl overflow-hidden border-b md:border border-gray-200
                    sticky top-0 z-10 md:static md:top-4">
        <nav className="flex flex-row md:flex-col text-xs overflow-x-auto md:overflow-y-auto scrollbar-hide
                       max-h-[300px] md:max-h-[400px]">
            {mode === 'categories' ? (
                <>
                    {categories && categories.length > 0 ? categories.map((category) => (
                        <div
                            key={category._id || category.name}
                            className="flex flex-col items-center justify-center p-2 py-3 cursor-pointer transition duration-150 relative text-gray-700 h-20 w-24 flex-shrink-0 hover:bg-gray-100"
                            onClick={() => onCategoryClick(category)}
                       
                       >
                            <img
                                src={category.imageUrl || category.image || 'https://placehold.co/32x32/96c73c/fff?text=Cat'}
                                alt={category.name}
                                className="w-8 h-8 rounded-full mb-1 object-cover"
                                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/32x32/96c73c/fff?text=Cat' }}
                            />
                            <span className="text-[10px] text-center leading-none px-0.5">{category.name}</span>
                        </div>
                    )) : (
                        <div className="text-center text-gray-500 py-4">No categories available</div>
                    )}
                </>
            ) : (
                <>
                    {/* Back button */}
                    <div
                        className="flex flex-col items-center justify-center p-2 py-3 cursor-pointer transition duration-150 relative text-gray-700 h-20 w-24 flex-shrink-0 hover:bg-gray-100"
                        onClick={onBackToCategories}
                    >
                        <img
                            src="https://placehold.co/32x32/96c73c/fff?text=Back"
                            alt="Back"
                            className="w-8 h-8 rounded-full mb-1 object-cover"
                        />
                        <span className="text-[10px] text-center leading-none px-0.5">Back</span>
                    </div>
                    {/* "All" option to show all products in category */}
                    <div
                        key="all"
                        className={`flex flex-col items-center justify-center p-2 py-3 cursor-pointer transition duration-150 relative text-gray-700 h-20 w-24 flex-shrink-0
                            ${!activeSubcategory
                                ? 'bg-green-50 font-bold border-b-4 md:border-b-0 md:border-r-4 border-green-600'
                                : 'hover:bg-gray-100'
                            }`}
                        onClick={() => onSubcategoryClick(null)}
                    >
                        <img
                            src="https://placehold.co/32x32/96c73c/fff?text=All"
                            alt="All"
                            className="w-8 h-8 rounded-full mb-1 object-cover"
                        />
                        <span className="text-[10px] text-center leading-none px-0.5">All</span>
                    </div>
                    {subcategories && subcategories.length > 0 ? subcategories.map((subcategory) => (
                        <div
                            key={subcategory._id || subcategory.name}
                            // w-24 and flex-shrink-0 ensure proper horizontal scrolling on mobile
                            className={`flex flex-col items-center justify-center p-2 py-3 cursor-pointer transition duration-150 relative text-gray-700 h-20 w-24 flex-shrink-0
                                ${activeSubcategory && (activeSubcategory._id === subcategory._id || activeSubcategory.name === subcategory.name)
                                    ? 'bg-green-50 font-bold border-b-4 md:border-b-0 md:border-r-4 border-green-600' // Border bottom for mobile, right for desktop
                                    : 'hover:bg-gray-100'
                                }`
                            }
                            onClick={() => onSubcategoryClick(subcategory)}
                        >
                            {/* Image placeholder */}
                            <img
                                src={subcategory.imageUrl || subcategory.image || 'https://placehold.co/32x32/96c73c/fff?text=Veg'}
                                alt={subcategory.name}
                                className="w-8 h-8 rounded-full mb-1 object-cover"
                                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/32x32/96c73c/fff?text=Veg' }}
                            />
                            {/* Display text compactly with small font size and tight line height */}
                            <span className="text-[10px] text-center leading-none px-0.5">{subcategory.name}</span>
                        </div>
                    )) : (
                        <div className="text-center text-gray-500 py-4">No subcategories available</div>
                    )}
                </>
            )}
        </nav>
    </div>
);

const SEOContent = () => {
    const [seoContent, setSeoContent] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch full SEO content from backend, including price list
                const response = await productAPI.getSEOContent(); // Assuming this API returns the full HTML content
                setSeoContent(response.data.content || '');
            } catch (err) {
                console.error('Error fetching SEO content:', err);
                setSeoContent('');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div className="mt-12 p-6 bg-white border border-gray-100 rounded-xl shadow-sm">Loading SEO content...</div>;
    }

    return (
        <div className="mt-12 p-6 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-700 space-y-6">
            <div dangerouslySetInnerHTML={{ __html: seoContent }} />
        </div>
    );
};


const FreshVegitable = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [allCategories, setAllCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sidebarMode, setSidebarMode] = useState('categories');
  const [selectedSubcategories, setSelectedSubcategories] = useState([]);

  useEffect(() => {
    fetchAllCategories();
    fetchCategoryAndSubcategories();
  }, [slug]);

  useEffect(() => {
    fetchCategoryProducts();
  }, [selectedCategory, activeSubcategory]);

  const fetchAllCategories = async () => {
    try {
      const response = await categoryAPI.getAllCategories();
      setAllCategories(response.data.data || []);
    } catch (err) {
      console.error('Error fetching all categories:', err);
      setAllCategories([]);
    }
  };

  const fetchCategoryAndSubcategories = async () => {
    try {
      const response = await categoryAPI.getCategoryBySlug(slug);
      const category = response.data.data || response.data;
      setSubcategories(category.subcategories || []);
    } catch (err) {
      console.error('Error fetching category and subcategories:', err);
      setSubcategories([]);
    }
  };

  const fetchCategoryProducts = async () => {
    try {
      setLoading(true);
      const params = { category: selectedCategory ? selectedCategory.slug : slug };
      if (activeSubcategory) {
        params.subcategory = activeSubcategory.name;
      }
      const response = await productAPI.getProducts(params);
      setProducts(response.data.data.products);
    } catch (err) {
      setError('Failed to load products');
      console.error('Error fetching category products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSelectedSubcategories(category.subcategories || []);
    setSidebarMode('subcategories');
    setActiveSubcategory(null);
  };

  const handleBackToCategories = () => {
    setSidebarMode('categories');
    setSelectedCategory(null);
    setSelectedSubcategories([]);
    setActiveSubcategory(null);
  };

  const handleSubcategoryClick = (subcategory) => {
    setActiveSubcategory(subcategory);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{error}</h2>
          <button
            onClick={() => window.location.reload()}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* The main content area has padding that works well on all screens */}
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Main Product Display Section */}
        <h1 className="text-2xl font-bold mb-4 text-gray-800">Buy {selectedCategory ? selectedCategory.name : slug} Online</h1>

        {/* The main layout wrapper: flex-col on mobile, flex-row on desktop */}
        <div className="flex flex-col md:flex-row gap-6">

          {/* Subcategory Sidebar Container: Full width on mobile, fixed width on desktop */}
          <div className="w-full md:w-20 lg:w-24 flex-shrink-0">
            <SubcategorySidebar
              mode={sidebarMode}
              categories={allCategories}
              subcategories={selectedSubcategories}
              activeSubcategory={activeSubcategory}
              onCategoryClick={handleCategoryClick}
              onSubcategoryClick={handleSubcategoryClick}
              onBackToCategories={handleBackToCategories}
            />
          </div>

          {/* Right Content (Product Grid) - Takes up the rest of the space */}
          <div className="flex-1 min-w-0">
            {/* Scrollable Product Grid Wrapper */}
            <div className="max-h-[600px] overflow-y-auto pr-4 pb-4 bg-white p-4 rounded-xl shadow-md">
              {/* Grid Columns: Responsive columns set the product card count for each size */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </div>

            {/* Title for the second block (kept outside the scrollable area) */}
            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">{slug} Online</h2>
          </div>
        </div>

        {/* SEO/Content Section Below Grid */}
        <SEOContent />
      </div>

      {/* Fixed Scroll-to-Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition duration-300 z-20"
        aria-label="Scroll to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
};

export default FreshVegitable ;
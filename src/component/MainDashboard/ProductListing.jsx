import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { productAPI, categoryAPI } from '../../services/api';
import {
    Apple, Coffee, Fish, Milk, Snowflake, Cookie, ShoppingBag, Bone, Star, Plus, Clock, Eye, RefreshCw, Heart,
    UtensilsCrossed, Croissant, AlignLeft, Utensils, Home, Loader, Minus
} from 'lucide-react';


// --- COLOR CONSTANT ---
const PRIMARY_RED = '#F44336';
const HOVER_RED = '#E53935';

// Mock data removed - all data now fetched dynamically from API


// Map string names to lucide-react components
const IconMap = {
    Apple, Coffee, Fish, Milk, Snowflake, Cookie, ShoppingBag, Bone, Star, Plus, Clock, Eye, RefreshCw, Heart,
    UtensilsCrossed, Croissant, AlignLeft, Utensils, Home
};

// --- HELPER COMPONENTS ---

// Helper to resolve icon by name string
const IconResolver = ({ name, size = 23, className = '' }) => {
    const IconComponent = IconMap[name];
    return IconComponent ? <IconComponent size={size} className={className} /> : <div className="w-4 h-4"></div>;
};

// Component to handle product images (using a simple placeholder for realism)
const ProductImage = React.forwardRef(({ alt, size = 140, isHovered, imageUrl, index }, ref) => (
    <div
        className="flex justify-center items-center w-full transition-all duration-300"
        style={{
            height: size + 'px',
            transform: isHovered ? 'scale(1.05) translateY(-5px)' : 'scale(1) translateY(0)',
        }}
        ref={ref}
    >
        {imageUrl ? (
            <img
                src={imageUrl}
                alt={alt}
                className="w-44 h-28 mt-7 object-cover"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    // If image fails to load, show the product name
                    const parent = e.target.parentElement;
                    if (parent && !parent.querySelector('.fallback-text')) {
                        const textElement = document.createElement('div');
                        textElement.className = 'fallback-text text-center text-gray-600 font-medium text-sm';
                        textElement.textContent = alt;
                        parent.appendChild(textElement);
                    }
                }}
            />
        ) : (
            <div className="w-44 mt-7 flex items-center justify-center bg-gray-100 rounded-lg text-center text-gray-600 font-medium text-sm p-4">
                {alt}
            </div>
        )}
    </div>
));


// --- PRODUCT CARD ---
const ProductCard = ({ product, index }) => {
    const navigate = useNavigate();
    const { cart, addItem, updateQty, getItemQuantity } = useCart();
    const [isHovered, setIsHovered] = useState(false);
    const [quantity, setQuantity] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const rating = product.rating || 5;

    // Sync quantity with cart context
    useEffect(() => {
        const cartQty = getItemQuantity(product._id);
        setQuantity(cartQty);
    }, [cart, product._id]);

    // Calculate the y-translation based on hover state for the smooth "slide up" effect
    const overlayStyle = {
        transform: isHovered ? 'translateY(-50%)' : 'translateY(100%)',
        opacity: isHovered ? 1 : 0,
        transition: 'transform 300ms ease-out, opacity 300ms ease-out',
        pointerEvents: isHovered ? 'auto' : 'none',
    };

    const handleAddToCart = async (e) => {
        e.stopPropagation();
        setIsAnimating(true);
        setQuantity(1); // Immediate UI update
        const result = await addItem(product._id, 1);
        if (!result.success) {
            alert(result.message);
            setQuantity(0); // Revert on failure
        }
        setTimeout(() => setIsAnimating(false), 300);
    };

    const handleIncrement = async (e) => {
        e.stopPropagation();
        const newQty = quantity + 1;
        setQuantity(newQty); // Immediate UI update
        await updateQty(product._id, newQty);
    };

    const handleDecrement = async (e) => {
        e.stopPropagation();
        const newQty = quantity - 1;
        if (newQty <= 0) {
            setQuantity(0); // Immediate UI update
            await updateQty(product._id, 0);
        } else {
            setQuantity(newQty); // Immediate UI update
            await updateQty(product._id, newQty);
        }
    };

    const handleViewDetails = () => {
        navigate(`/product/${product._id || product.id}`);
    };

    return (
        <div
            className="bg-white p-2 sm:p-4 shadow-sm rounded-xl border border-gray-100 flex flex-col relative transition-shadow hover:shadow-lg overflow-hidden cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleViewDetails}
        >
            {product.isNew && (
                <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold py-1 px-2 rounded-lg z-10 shadow-md">
                    NEW
                </span>
            )}

            {/* Product Image Placeholder (Now uses the transition logic) */}
            <ProductImage alt={product.name} isHovered={isHovered} imageUrl={product.images?.[0]?.url || product.images?.[0] || product.imageUrl} index={index} />

            {/* Hover Overlay Container */}
            <div
                className="absolute inset-x-0 top-1/2 flex justify-center items-center z-20"
                style={overlayStyle}
            >
                <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-xl py-2 px-4 flex space-x-4 border border-gray-200">
                    <button
                        className="p-2 rounded-full text-gray-700 hover:bg-gray-100 transition-colors"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleViewDetails();
                        }}
                    >
                        <Eye size={20} />
                    </button>
                    <div className="border-l border-gray-200"></div> {/* Divider */}
                    <button className="p-2 rounded-full text-gray-700 hover:bg-gray-100 transition-colors">
                        <RefreshCw size={20} />
                    </button>
                    <div className="border-l border-gray-200"></div> {/* Divider */}
                    <button className="p-2 rounded-full text-gray-700 hover:bg-gray-100 transition-colors">
                        <Heart size={20} />
                    </button>
                </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col mt-3 space-y-1 flex-grow">
                <h3 className="text-sm font-medium text-gray-700 leading-snug mt-9">
                    {product.name} <span className="text-xs text-gray-400 font-normal ml-1">{product.unit || product.weight}</span>
                </h3>

                {/* Rating */}
                <div className="flex items-center text-yellow-500 my-1">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" className="mr-0.5" />
                    ))}
                    <span className="text-xs text-gray-500 ml-2">({rating}.0)</span>
                </div>

                {/* Stock Status */}
                <p className="text-xs text-green-500 font-medium">
                    {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </p>

                {/* Price and Cart Controls */}
                <div className="flex flex-col sm:flex-row sm:justify-between items-center pt-2 space-y-2 sm:space-y-0">
                    <div className="flex items-baseline space-x-2">
                        <span className="text-sm font-bold" style={{ color: PRIMARY_RED }}>
                            ₹{product.price?.toFixed(2) || product.currentPrice?.toFixed(2)}
                        </span>
                    </div>

                    {/* Cart Controls */}
                    <div className="flex items-center">
                        {quantity === 0 ? (
                            <button
                                onClick={handleAddToCart}
                                className={`text-white px-4 py-2 rounded-md font-medium text-base transition-all duration-200 shadow-lg`}
                                style={{ backgroundColor: PRIMARY_RED }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = HOVER_RED}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = PRIMARY_RED}
                                disabled={isAnimating || product.stock <= 0}
                            >
                                {isAnimating ? <Loader size={16} /> : 'ADD'}
                            </button>
                        ) : (
                            <div className="flex items-center rounded-md overflow-hidden shadow-lg animate-in slide-in-from-right-2 duration-200" style={{ backgroundColor: PRIMARY_RED }}>
                                <button
                                    onClick={handleDecrement}
                                    className="text-white hover:bg-red-700 px-3 py-2 transition-colors duration-100 active:scale-95"
                                    style={{ backgroundColor: PRIMARY_RED }}
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="text-white font-medium text-base px-3 py-2 min-w-[36px] text-center" style={{ backgroundColor: HOVER_RED }}>
                                    {quantity}
                                </span>
                                <button
                                    onClick={handleIncrement}
                                    className="text-white hover:bg-red-700 px-3 py-2 transition-colors duration-100 active:scale-95"
                                    style={{ backgroundColor: PRIMARY_RED }}
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- COUNTDOWN TIMER ---
const CountdownTimer = () => {
    // Simulating a fixed countdown time to start from
    const calculateTimeLeft = () => {
        const fixedHours = 14;
        const fixedMinutes = 23;
        const fixedSeconds = 58;
        return { hours: fixedHours, minutes: fixedMinutes, seconds: fixedSeconds };
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        // If the timer is already zero, stop the effect
        if (timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0) return;

        const timer = setTimeout(() => {
            setTimeLeft(prevTime => {
                let { hours, minutes, seconds } = prevTime;

                if (seconds > 0) {
                    seconds -= 1;
                } else if (minutes > 0) {
                    // Rollover from seconds to minutes
                    minutes -= 1;
                    seconds = 59;
                } else if (hours > 0) {
                    // Rollover from minutes to hours
                    hours -= 1;
                    minutes = 59;
                    seconds = 59;
                } else {
                    // Timer reached 00:00:00
                    return { hours: 0, minutes: 0, seconds: 0 };
                }

                return { hours, minutes, seconds };
            });
        }, 1000);

        return () => clearTimeout(timer);
    }, [timeLeft]); // Dependency ensures the useEffect runs every second

    const TimeSegment = ({ value }) => (
        <span className="font-extrabold text-2xl leading-none px-1.5">{String(value).padStart(2, '0')}</span>
    );

    return (
        <div className="flex items-center text-white p-3 rounded-xl shadow-lg w-fit" style={{ backgroundColor: PRIMARY_RED }}>
            <Clock size={20} className="mr-2 opacity-90" />
            <span className="text-sm font-semibold mr-3">Expires in: </span>
            <div className="flex items-center divide-x divide-white divide-opacity-40">
                <TimeSegment value={timeLeft.hours} />
                <TimeSegment value={timeLeft.minutes} />
                <TimeSegment value={timeLeft.seconds} />
            </div>
        </div>
    );
};





// --- NEW SECTION: PROMOTIONAL BANNERS ---
const PromotionalBanners = () => {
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
        <div className="flex flex-col lg:flex-row gap-2 sm:gap-4 mb-4 sm:mb-6">
            {/* Banner 1: Testy Mushrooms */}
            <div
                className="flex-1 h-40 sm:h-48 rounded-xl shadow-md relative overflow-hidden p-4 sm:p-6 flex items-center justify-between bg-white border border-gray-100 cursor-pointer"
                onClick={handleBannerClick}
            >
                <div className="relative z-10 space-y-1 sm:space-y-2">
                    <span className="text-lg sm:text-2xl font-semibold" style={{ color: 'black' }}>50% offer</span>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-red-500">Testy Mushrooms</h3>
                    <button
                        className="flex items-center text-white py-1 sm:py-2 px-3 sm:px-4 rounded-full font-semibold transition-colors shadow-md text-xs sm:text-sm"
                        style={{ backgroundColor: PRIMARY_RED }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = HOVER_RED}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = PRIMARY_RED}
                        onClick={(e) => {
                            e.stopPropagation();
                            handleBannerClick();
                        }}
                    >
                        Shop Now <span className="ml-1 sm:ml-2">→</span>
                    </button>
                </div>
                {/* No local image - backend will provide if needed */}

            </div>

            {/* Banner 2: Fresh MEAT */}
            <div
                className="flex-1 h-40 sm:h-48 rounded-xl shadow-md relative overflow-hidden p-4 sm:p-6 flex items-center justify-between bg-white border border-gray-100 cursor-pointer"
                onClick={handleBannerClick}
            >
                <div className="relative z-10 space-y-1 sm:space-y-2">
                    <span className="text-lg sm:text-2xl font-semibold" style={{ color: 'black' }}>50% offer</span>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-red-500">Fresh MEAT</h3>
                    <button
                        className="flex items-center text-white py-1 sm:py-2 px-3 sm:px-4 rounded-full font-semibold transition-colors shadow-md text-xs sm:text-sm"
                        style={{ backgroundColor: PRIMARY_RED }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = HOVER_RED}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = PRIMARY_RED}
                        onClick={(e) => {
                            e.stopPropagation();
                            handleBannerClick();
                        }}
                    >
                        Shop Now <span className="ml-1 sm:ml-2">→</span>
                    </button>
                </div>
                {/* No local image - backend will provide if needed */}
            </div>
        </div>
    );
};

// --- MAIN PRODUCT LIST ---
const ProductList = () => {
    const location = useLocation();
    const [products, setProducts] = useState([]);
    const [searchedProducts, setSearchedProducts] = useState([]);
    const [categoryProducts, setCategoryProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [coldDrinksProducts, setColdDrinksProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const itemsPerPage = 12; // Adjust as needed for grid layout

    // Get search query from URL
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const query = params.get('search') || '';
        setSearchQuery(query);
        setCurrentPage(1); // Reset page when search changes
    }, [location.search]);

    // Calculate pagination for all products (when no search)
    const totalPages = Math.ceil(products.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentProducts = products.slice(startIndex, endIndex);

    // Pagination handlers
    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // Check if we're on a category page
                const pathParts = location.pathname.split('/');
                const isCategoryPage = pathParts[1] === 'category';
                const categoryName = isCategoryPage ? pathParts[2] : null;

                if (searchQuery.trim()) {
                    // Search mode: fetch searched products and related category products
                    const [searchRes, categoriesRes] = await Promise.all([
                        productAPI.searchProducts(searchQuery.trim()),
                        categoryAPI.getAllCategories()
                    ]);

                    const searched = searchRes.data.results || [];
                    setSearchedProducts(searched);
                    setCategories(categoriesRes.data.data || []);

                    // If we have searched products, get products from their categories
                    if (searched.length > 0) {
                        const categoryIds = [...new Set(searched.map(p => p.category).filter(Boolean))];
                        const categoryPromises = categoryIds.map(catId =>
                            productAPI.getProductsByCategory(catId).catch(() => ({ data: { data: [] } }))
                        );
                        const categoryResults = await Promise.all(categoryPromises);
                        const allCategoryProducts = categoryResults.flatMap(res => res.data.data || []);
                        // Remove duplicates and searched products from category products
                        const searchedIds = new Set(searched.map(p => p._id));
                        const uniqueCategoryProducts = allCategoryProducts.filter(p => !searchedIds.has(p._id));
                        setCategoryProducts(uniqueCategoryProducts);
                    } else {
                        setCategoryProducts([]);
                    }

                    setProducts([]); // Clear all products when searching
                    setColdDrinksProducts([]); // Clear cold drinks when searching
                } else if (isCategoryPage && categoryName) {
                    // Category mode: fetch products for specific category
                    const categoriesRes = await categoryAPI.getAllCategories();
                    const allCategories = categoriesRes.data.data || [];
                    setCategories(allCategories);

                    if (categoryName === 'daily-essentials') {
                        // Special handling for daily-essentials: fetch only from Dairy, Bread & Eggs category
                        const categoryPromises = [
                            productAPI.getProductsByCategorySlug('dairy--bread---eggs').catch(() => ({ data: { data: [] } }))
                        ];
                        const categoryResults = await Promise.all(categoryPromises);
                        const allCategoryProducts = categoryResults.flatMap(res => res.data.data || []);
                        // Remove duplicates
                        const uniqueProducts = allCategoryProducts.filter((product, index, self) =>
                            index === self.findIndex(p => p._id === product._id)
                        );
                        setProducts(uniqueProducts);
                    } else {
                        // Normal category fetch
                        const categoryRes = await productAPI.getProductsByCategoryName(categoryName);
                        setProducts(categoryRes.data.data || []);
                    }

                    setSearchedProducts([]);
                    setCategoryProducts([]);
                    setColdDrinksProducts([]);
                } else {
                    // Normal mode: fetch all products and categories
                    const [productsRes, categoriesRes] = await Promise.all([
                        productAPI.getAllProducts(),
                        categoryAPI.getAllCategories()
                    ]);

                    const allProducts = productsRes.data.data.products || [];
                    const allCategories = categoriesRes.data.data || [];

                    setProducts(allProducts);
                    setCategories(allCategories);
                    setSearchedProducts([]);
                    setCategoryProducts([]);

                    // Fetch Cold Drinks & Juices products
                    const coldDrinksCategory = allCategories.find(cat => cat.name === 'Cold Drinks & Juices');
                    if (coldDrinksCategory) {
                        try {
                            const coldDrinksRes = await productAPI.getProductsByCategoryName('Cold Drinks & Juices');
                            setColdDrinksProducts(coldDrinksRes.data.data.products || []);
                        } catch (err) {
                            console.error('Error fetching cold drinks products:', err);
                            setColdDrinksProducts([]);
                        }
                    } else {
                        setColdDrinksProducts([]);
                    }
                }
            } catch (err) {
                console.error('Error fetching data:', err);
                setError('Failed to load products and categories');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [searchQuery, location.pathname]);

    if (loading) {
        return (
            <div className="flex-1 p-4 sm:p-6 space-y-4">
                <div className="flex justify-center items-center h-64">
                    <Loader size={40} className="animate-spin text-red-500" />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex-1 p-4 sm:p-6 space-y-4">
                <div className="text-center text-red-500">{error}</div>
            </div>
        );
    }

    return (
        <div className="flex-1 p-2 sm:p-4 space-y-2 sm:space-y-4">

            {/* 1. Top Save Today Section (Existing) */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
                <div className="flex-1">
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Top Save Today</h1>
                    <p className="text-gray-500 mt-1 text-xs sm:text-sm">
                        Don't miss this opportunity at a special discount just for this week.
                    </p>
                </div>
                <div className="w-full sm:w-auto">
                    <CountdownTimer />
                </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
                {products.slice(0, 8).map((product, index) => (
                    <div key={product._id} className="flex-shrink-0 w-48 sm:w-auto">
                        <ProductCard product={product} index={index} />
                    </div>
                ))}
            </div>

            {/* --- NEW SECTIONS START HERE --- */}

            {/* 2. Cold Drinks & Juices */}
            <div className="bg-white p-1 sm:p-2 shadow-md rounded-lg mb-2 sm:mb-4 overflow-hidden">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Cold Drinks & Juices</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 mt-4">
                    {(Array.isArray(coldDrinksProducts) ? coldDrinksProducts.slice(0, 6) : []).map((product, index) => (
                        <div key={product._id} className="flex-shrink-0 w-48 sm:w-auto">
                            <ProductCard product={product} index={index} />
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Promotional Banners */}
            <PromotionalBanners />

            {/* 4. All Products Section with Pagination */}
            <div className="pt-2 sm:pt-4">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">All Products</h2>
                <p className="text-gray-500 mt-1 mb-4 sm:mb-6 text-xs sm:text-sm">
                    Browse through our complete collection of products
                </p>

                {/* Product Grid for All Products */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
                    {currentProducts.map((product, index) => (
                        <div key={product._id} className="flex-shrink-0 w-48 sm:w-auto">
                            <ProductCard product={product} index={startIndex + index} />
                        </div>
                    ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="flex justify-end items-center space-x-4 py-4 px-4 border-t border-gray-200 mt-4">
                        <button
                            onClick={handlePrevPage}
                            disabled={currentPage === 1}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                                currentPage === 1
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                            }`}
                        >
                            Previous
                        </button>
                        <span className="text-sm text-gray-700">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={handleNextPage}
                            disabled={currentPage === totalPages}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                                currentPage === totalPages
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                            }`}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

// --- MAIN APP COMPONENT ---
export default function ProductListing() {
    return (
        <div
            className="min-h-screen pt-0 px-6 sm:px-12"
            style={{ fontFamily: "'Public Sans', sans-serif" }}
        >
            <div className="max-w-[1400px] mx-auto">

                {/* --- Product List Section --- */}
                <div className="w-full">
                    <ProductList />
                </div>

            </div>
        </div>
    );
}

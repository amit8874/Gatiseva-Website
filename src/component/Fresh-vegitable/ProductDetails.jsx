import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import { useCart } from '../../context/CartContext';
import LoginModal from '../MainDashboard/UserModal';


// --- Custom Inline Icons (Emulating Lucide/Vector Icons) ---

const TruckIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck">
    <path d="M10 18H5V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12h1a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-2h-3"/><circle cx="7" cy="18" r="3"/><path d="M19 18a3 3 0 0 0-3-3h-2"/><circle cx="17" cy="18" r="3"/>
  </svg>
);

const TagIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-tag">
    <path d="M12.58 20.91a2 2 0 0 0 2.83 0L22 13.17V8a2 2 0 0 0-2-2h-5.17l-7.92 7.92a2 2 0 0 0 0 2.83z"/><path d="M7 11h-.01"/><path d="M12.58 20.91a2 2 0 0 0 2.83 0L22 13.17V8a2 2 0 0 0-2-2h-5.17l-7.92 7.92a2 2 0 0 0 0 2.83z"/><path d="M7 11h-.01"/>
  </svg>
);

const PackageIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package">
    <path d="M12.89 1.45L15 2.5 17.11 1.45 19 2.5v19l-7-3.5-7 3.5V2.5l1.89-1.05L12 2.5z"/><path d="M12 2.5v15.5"/><path d="M5 5.5l7 3.5 7-3.5"/>
  </svg>
);

// --- Dummy Data ---
const DUMMY_RECIPES = [
  { image: "https://placehold.co/300x300/A0A0A0/ffffff?text=Tomato+Salad", name: "Fresh Tomato Salad" },
  { image: "https://placehold.co/300x300/A0A0A0/ffffff?text=Tomato+Soup", name: "Creamy Tomato Soup" },
  { image: "https://placehold.co/300x300/A0A0A0/ffffff?text=Tomato+Pasta", name: "Tomato Basil Pasta" }
];

// --- Sub-Components ---

const UnitOption = ({ option, isSelected, onClick }) => (
  <button
    onClick={onClick}
    className={`p-3 text-center rounded-lg border transition duration-200 ${
      isSelected
        ? 'border-red-600 ring-2 ring-red-100' // Changed from green
        : 'border-gray-300 hover:border-red-300' // Changed from green
    }`}
  >
    <div className="text-xs font-semibold bg-blue-100 text-blue-600 px-1 py-0.5 inline-block mb-1">
      {option.discount}% OFF
    </div>
    <p className="font-semibold text-gray-800 text-sm">{option.label}</p>
    <p className="text-sm font-bold text-gray-900">
      ₹{option.price}{' '}
      <span className="text-xs text-gray-400 line-through font-normal">
        ₹{option.mrp}
      </span>
    </p>
  </button>
);

const FeatureItem = ({ icon: Icon, title, description, color = 'text-red-600' }) => ( // Changed default color to red
  <div className="flex space-x-4 py-3 items-start">
    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${color}`}>
        <Icon className="w-8 h-8" strokeWidth={1} />
    </div>
    <div className="flex-1">
      <p className="font-bold text-base text-gray-800">{title}</p>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  </div>
);

const ProductCard = ({ product, onAddToCart }) => (
  <div className="flex-shrink-0 w-48 bg-white relative">
    {/* Discount Tag */}
    <div className="absolute top-2 left-2 text-xs font-bold bg-blue-600 text-white px-2 py-0.5 ">
      {product.discount}% OFF
    </div>

    <div className="p-2 pt-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-contain mb-2"
          onError={(e) => {e.target.onerror = null; e.target.src="https://placehold.co/100x100/A0A0A0/ffffff?text=Product"}}
        />
        <div className="flex items-center text-xs text-gray-500 mb-1">
            <svg className="w-3 h-3 text-gray-400 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            8 MINS
        </div>
        <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
        <p className="text-xs text-gray-500">{product.weight}</p>

        <div className="flex justify-between items-end mt-2">
          <div>
            <p className="font-semibold text-sm text-gray-800">
                ₹{product.price}
            </p>
            <p className="text-xs text-gray-400 line-through">
                ₹{product.mrp}
            </p>
          </div>
          <button
            onClick={onAddToCart}
            className="bg-white border border-red-600 text-red-600 px-3 py-1.5 text-xs font-bold uppercase hover:bg-red-50 transition duration-150"
          >
            ADD
          </button>
        </div>
    </div>
  </div>
);

const RecipeCard = ({ recipe }) => (
    <div className="flex-shrink-0 w-full sm:w-1/3 p-2">
        <div className="bg-white overflow-hidden">
            <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-100 object-cover"
                onError={(e) => {e.target.onerror = null; e.target.src="https://placehold.co/300x300/A0A0A0/ffffff?text=Recipe"}}
            />
            <div className="p-3">
                <p className="text-sm font-medium text-gray-700 text-center">{recipe.name}</p>
            </div>
        </div>
    </div>
);




// --- Main Component ---
const ProductDetails = () => {
  const { slug } = useParams();
  const { addToCart, toggleCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [unitOptions, setUnitOptions] = useState([]);
  const [showProductDetails, setShowProductDetails] = useState(false);
  const [topProducts, setTopProducts] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingTop, setLoadingTop] = useState(false);
  const [loadingRelated, setLoadingRelated] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    setAddingToCart(true);
    const result = await addToCart(product._id);
    setAddingToCart(false);
    if (!result.success && !result.loginRequired) {
      alert(result.message);
    }
  };

  const handleAddToCartFromCard = async (productId) => {
    const result = await addToCart(productId);
    if (!result.success && !result.loginRequired) {
      alert(result.message);
    }
  };

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/products/${slug}`);
        if (response.data.success) {
          setProduct(response.data.data);
          // Set unit options and default selected unit
          const prod = response.data.data;
          const unitOpts = [];
          if (prod.unit && prod.price) {
            unitOpts.push({
              label: `${prod.weight || prod.unit}`,
              price: prod.price,
              mrp: prod.originalPrice || prod.price,
              discount: prod.originalPrice ?
                Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100) : 0
            });
          }
          // Add more units if available (e.g., from variants)
          if (prod.variants && prod.variants.length > 0) {
            prod.variants.forEach(variant => {
              unitOpts.push({
                label: `${variant.weight || variant.unit}`,
                price: variant.price,
                mrp: variant.originalPrice || variant.price,
                discount: variant.originalPrice ?
                  Math.round(((variant.originalPrice - variant.price) / variant.originalPrice) * 100) : 0
              });
            });
          }
          setUnitOptions(unitOpts);
          if (unitOpts.length > 0) {
            setSelectedUnit(unitOpts[0]);
          }
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError('Failed to load product details');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProductDetails();
    }
  }, [slug]);
  
useEffect(() => {
  if (product && product.category) {
    const fetchCategoryProducts = async (category) => {
      try {
        setLoadingTop(true);
        setLoadingRelated(true);

        // Use the category slug endpoint
        const response = await api.get(`/products/category/slug/${category.slug}`);

        if (response.data.success) {
          const categoryProducts = response.data.data;

          // Ensure categoryProducts is an array before slicing
          const productsArray = Array.isArray(categoryProducts) ? categoryProducts : [];

          // Exclude current product and show top 10 products from this category
          const topProductsFiltered = productsArray
            .filter(p => p._id !== product._id)
            .slice(0, 10);

          setTopProducts(topProductsFiltered);

          const related = productsArray
            .filter(p => p._id !== product._id)
            .slice(10, 15);

          setRelatedProducts(related);
        }
      } catch (err) {
        console.error('Error fetching category products:', err);
      } finally {
        setLoadingTop(false);
        setLoadingRelated(false);
      }
    };

    fetchCategoryProducts(product.category);
  }
}, [product, slug]);


  // Function to generate a different set of placeholder images for the horizontal sections
  const getProductImage = (name) => {
    const seed = name.length * 10;
    return `https://placehold.co/100x100/${(seed * 111111) % 999999}/ffffff?text=${name.split(' ')[0]}`;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button
            onClick={() => window.history.back()}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Product not found</p>
          <button
            onClick={() => window.history.back()}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Mobile Fixed Header */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-2">
            <TruckIcon className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">8 minutes</span>
          </div>
          <div className="text-sm text-gray-600">
            <span className="font-medium">Location:</span> Your Area
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-0 pb-20 lg:pb-0">

        <div className="grid lg:grid-cols-2 gap-12 bg-white p-8  mb-8">
          
          {/* Left Column - Image & Thumbnails */}
          <div className="flex flex-col items-center">
            <img
              src={product.images?.[selectedImageIndex]?.url || product.images?.[selectedImageIndex] || product.imageUrl || "https://placehold.co/400x400/D3D3D3/000?text=No+Image"}
              alt={product.name}
              className="w-full max-w-lg h-auto object-cover rounded-xl border border-gray-200"
              onError={(e) => {e.target.onerror = null; e.target.src="https://placehold.co/400x400/D3D3D3/000?text=Main+Image"}}
            />

            {/* Thumbnails */}
            <div className="flex space-x-3 mt-6">
              {(product.images && product.images.length > 0 ? product.images : [null, null, null, null]).map((src, index) => (
                <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`p-1 border-2 transition-all duration-200 ${
                      selectedImageIndex === index
                        ? 'border-red-600 ring-2 ring-red-100'
                        : 'border-gray-200 hover:border-red-400'
                    }`}
                >
                  <img
                    src={src?.url || src || "https://placehold.co/64x64/E0E0E0/000?text=T"}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-16 h-16 object-cover rounded-md"
                    onError={(e) => {e.target.onerror = null; e.target.src="https://placehold.co/64x64/E0E0E0/000?text=T"}}
                  />
                </button>
              ))}
            </div>

            {/* Product Details (Below image in original screenshot layout) */}
            <div className="mt-8 pt-4 border-t border-gray-100 w-full max-w-sm text-left">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Product Details</h3>
                <h4 className="font-semibold text-gray-700">Description</h4>
                <p className="text-sm text-gray-500">{product.description || 'No description available'}</p>
                <button
                    onClick={() => setShowProductDetails(!showProductDetails)}
                    className="text-red-600 text-sm font-medium mt-2 hover:text-red-700 focus:outline-none" // Changed from green
                >
                    View more details
                    <svg className={`inline w-4 h-4 ml-1 transform transition-transform ${showProductDetails ? 'rotate-180' : 'rotate-0'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
                </button>
                {/* Placeholder for actual product details when expanded */}
                {showProductDetails && (
                    <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-600">
                        <p>Stock: {product.stock || 'N/A'}</p>
                        <p>Unit: {product.unit || 'N/A'}</p>
                        <p>Weight: {product.weight || 'N/A'}</p>
                        {product.tags && product.tags.length > 0 && (
                          <p>Tags: {product.tags.join(', ')}</p>
                        )}
                    </div>
                )}
            </div>
          </div>
          
          {/* Right Column - Details & Purchasing */}
          <div className="space-y-6">
            <h1 className="text-2xl font-extrabold text-gray-900">
              {product.name}
            </h1>

            {/* Unit Selection */}
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">Select Unit</p>
              <div className="flex space-x-3">
                {unitOptions.map((option, index) => (
                  <UnitOption
                    key={index}
                    option={option}
                    isSelected={selectedUnit && selectedUnit.label === option.label}
                    onClick={() => setSelectedUnit(option)}
                  />
                ))}
              </div>
            </div>
            
            {/* Price and Add to Cart */}
            <div className="py-4 border-t border-b border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-xl font-bold text-gray-900">{selectedUnit ? selectedUnit.label : 'Select Unit'}</p>
                <p className="text-2xl font-extrabold text-gray-900 mt-1">
                  ₹{selectedUnit ? selectedUnit.price : 'N/A'} <span className="text-sm text-gray-400 line-through font-normal mr-2">MRP ₹{selectedUnit ? selectedUnit.mrp : 'N/A'}</span>
                  <span className="text-sm font-bold bg-blue-100 text-blue-600 px-2 py-1 rounded-md">
                    {selectedUnit ? selectedUnit.discount : 0}% OFF
                  </span>
                </p>
                <p className="text-xs text-gray-500 mt-1">(Inclusive of all taxes)</p>
              </div>
          <button
            className="hidden lg:block bg-red-600 text-white px-6 py-3 font-bold rounded-lg shadow-md hover:bg-red-700 transition duration-150 focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 disabled:opacity-50"
            onClick={handleAddToCart}
            disabled={addingToCart}
          >
            {addingToCart ? 'Adding...' : 'Add to Cart'}
          </button>
            </div>

            {/* Why shop from GatiSeva? */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Why shop from GatiSeva?</h2> {/* Changed from blinkit */}
              <div className="space-y-4">
                <FeatureItem
                  icon={TruckIcon}
                  title="Superfast Delivery"
                  description="Get your order delivered to your doorstep at the earliest from dark stores near you."
                  color="text-yellow-500"
                />
                <FeatureItem
                  icon={TagIcon}
                  title="Best Prices & Offers"
                  description="Best price destination with offers directly from the manufacturers."
                  color="text-yellow-500"
                />
                <FeatureItem
                  icon={PackageIcon}
                  title="Wide Assortment"
                  description="Choose from 5000+ products across food, personal care, household & other categories."
                  color="text-yellow-500"
                />
              </div>
            </div>

          </div>
        </div>

        {/* --- Full Width Sections Below Main Product (New Order) --- */}

        {/* 1. Top 10 products in this category (NEW SECTION) */}
        <div className="my-10">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Top 10 products in this category</h2>
          {loadingTop ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
            </div>
          ) : (
            <div className="flex overflow-x-auto space-x-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
              {topProducts.map((product, index) => (
                <ProductCard key={index} product={product} onAddToCart={() => handleAddToCartFromCard(product._id)} />
              ))}
            </div>
          )}
        </div>


        
        {/* 3. People Also Bought Section */}
        <div className="my-10">
          <h2 className="text-xl font-bold text-gray-900 mb-6">People also bought</h2>
          {loadingRelated ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
            </div>
          ) : (
            <div className="flex overflow-x-auto space-x-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
              {relatedProducts.map((product, index) => (
                <ProductCard key={index} product={product} onAddToCart={() => handleAddToCartFromCard(product._id)} />
              ))}
            </div>
          )}
        </div>

        {/* 4. Tomato Recipes Section (Remains last) */}
        <div className="my-10">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Tomato recipes for you</h2>
          <div className="flex flex-col sm:flex-row -mx-2">
            {DUMMY_RECIPES.map((recipe, index) => (
                <RecipeCard key={index} recipe={recipe} />
            ))}
          </div>
        </div>

      </div>
      
      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-50 lg:hidden">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-900">{selectedUnit ? selectedUnit.label : 'Select Unit'}</p>
            <p className="text-lg font-extrabold text-gray-900">
              ₹{selectedUnit ? selectedUnit.price : 'N/A'} <span className="text-sm text-gray-400 line-through font-normal">₹{selectedUnit ? selectedUnit.mrp : 'N/A'}</span>
            </p>
          </div>
          <button
            className="bg-red-600 text-white px-6 py-3 font-bold rounded-lg shadow-md hover:bg-red-700 transition duration-150 focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 disabled:opacity-50"
            onClick={handleAddToCart}
            disabled={addingToCart}
          >
            {addingToCart ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Footer Space */}
      <div className="h-20 lg:h-0"></div>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </div>
  );
};

export default ProductDetails;

import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Plus, Minus } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addItem, updateQty, getItemQuantity } = useCart();
  const [quantity, setQuantity] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Sync quantity with cart context
  useEffect(() => {
    const cartQty = getItemQuantity(product._id);
    setQuantity(cartQty);
  }, [product._id, getItemQuantity]);

  const handleAddToCart = async () => {
    setIsAnimating(true);
    const result = await addItem(product._id, 1);
    if (result.success) {
      setQuantity(prev => prev + 1);
    }
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleIncrement = async () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    await updateQty(product._id, newQty);
  };

  const handleDecrement = async () => {
    const newQty = quantity - 1;
    if (newQty <= 0) {
      setQuantity(0);
      await updateQty(product._id, 0);
    } else {
      setQuantity(newQty);
      await updateQty(product._id, newQty);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3 hover:shadow-md transition-shadow duration-200">
      {/* Product Image */}
      <div className="relative mb-3">
        <img
          src={product.images?.[0] || 'https://placehold.co/150x150/f0f0f0/333?text=No+Image'}
          alt={product.name}
          className="w-full h-32 object-contain rounded-md"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/150x150/f0f0f0/333?text=No+Image';
          }}
        />
      </div>

      {/* Product Name & Weight */}
      <div className="mb-2">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500">
          {product.weight || product.unit || '1 kg'}
        </p>
      </div>

      {/* Price & Cart Controls */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          {quantity === 0 ? (
            <span className="text-lg font-bold text-gray-900">
              ₹{product.price?.toFixed(2)}
            </span>
          ) : (
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900">
                ₹{(product.price * quantity)?.toFixed(2)} | Qty: {quantity}
              </span>
            </div>
          )}
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Cart Controls */}
        <div className="flex items-center">
          {quantity === 0 ? (
            <button
              onClick={handleAddToCart}
              className={`bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition-all duration-300 transform ${
                isAnimating ? 'scale-110 rotate-12' : 'scale-100 rotate-0'
              } shadow-lg hover:shadow-xl`}
              disabled={isAnimating}
            >
              ADD
            </button>
          ) : (
            <div className="flex items-center bg-green-600 rounded-full overflow-hidden shadow-lg animate-in slide-in-from-right-2 duration-300">
              <button
                onClick={handleDecrement}
                className="text-white hover:bg-green-700 px-3 py-2 transition-colors duration-200 active:scale-95"
              >
                <Minus size={16} />
              </button>
              <span className="text-white font-medium px-3 py-2 min-w-[40px] text-center bg-green-700">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="text-white hover:bg-green-700 px-3 py-2 transition-colors duration-200 active:scale-95"
              >
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

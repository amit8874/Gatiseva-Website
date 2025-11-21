import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartAPI, productAPI } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  // Load cart when user is authenticated or from localStorage for guests
  useEffect(() => {
    if (isAuthenticated) {
      loadCart();
    } else {
      // Load guest cart from localStorage
      const guestCart = localStorage.getItem('guestCart');
      if (guestCart) {
        try {
          setCart(JSON.parse(guestCart));
        } catch (error) {
          console.error('Error parsing guest cart:', error);
          setCart(null);
        }
      } else {
        setCart(null);
      }
    }
  }, [isAuthenticated]);

  const loadCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      setCart(response.data.data);
    } catch (error) {
      console.error('Error loading cart:', error);
      setCart(null);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      if (isAuthenticated) {
        // Authenticated user - use API
        setLoading(true);
        const response = await cartAPI.addToCart({ productId, quantity });
        setCart(response.data.data);
        return { success: true };
      } else {
        // Guest user - use localStorage
        setLoading(true);

        // First, fetch product details using the API service
        const productResponse = await productAPI.getProductById(productId);
        const product = productResponse.data.data;
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '{"items": [], "totalAmount": 0}');

        // Check if product already exists
        const existingItemIndex = guestCart.items.findIndex(item => item.product._id === productId);

        if (existingItemIndex > -1) {
          // Update quantity
          guestCart.items[existingItemIndex].quantity += quantity;
        } else {
          // Add new item with full product details
          const newItem = {
            product: {
              _id: product._id,
              name: product.name,
              price: product.price,
              images: product.images,
              unit: product.unit,
              weight: product.weight
            },
            quantity: quantity
          };
          guestCart.items.push(newItem);
        }

        // Recalculate total
        guestCart.totalAmount = guestCart.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);

        localStorage.setItem('guestCart', JSON.stringify(guestCart));
        setCart(guestCart);
        return { success: true };
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      return {
        success: false,
        message: error.message || 'Failed to add item to cart'
      };
    } finally {
      setLoading(false);
    }
  };

  const updateCartItem = async (productId, quantity) => {
    try {
      if (isAuthenticated) {
        setLoading(true);
        const response = await cartAPI.updateCartItem(productId, quantity);
        setCart(response.data.data);
        return { success: true };
      } else {
        // Guest user - update localStorage
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '{"items": [], "totalAmount": 0}');
        const itemIndex = guestCart.items.findIndex(item => item.product._id === productId);

        if (itemIndex > -1) {
          if (quantity <= 0) {
            // Remove item if quantity is 0 or less
            guestCart.items.splice(itemIndex, 1);
          } else {
            guestCart.items[itemIndex].quantity = quantity;
          }

          // Recalculate total
          guestCart.totalAmount = guestCart.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);

          localStorage.setItem('guestCart', JSON.stringify(guestCart));
          setCart(guestCart);
          return { success: true };
        }
        return { success: false, message: 'Item not found in cart' };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update cart item'
      };
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      if (isAuthenticated) {
        setLoading(true);
        const response = await cartAPI.removeFromCart(productId);
        setCart(response.data.data);
        return { success: true };
      } else {
        // Guest user - remove from localStorage
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '{"items": [], "totalAmount": 0}');
        const itemIndex = guestCart.items.findIndex(item => item.product._id === productId);

        if (itemIndex > -1) {
          guestCart.items.splice(itemIndex, 1);

          // Recalculate total
          guestCart.totalAmount = guestCart.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);

          localStorage.setItem('guestCart', JSON.stringify(guestCart));
          setCart(guestCart);
          return { success: true };
        }
        return { success: false, message: 'Item not found in cart' };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to remove item from cart'
      };
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      if (isAuthenticated) {
        setLoading(true);
        await cartAPI.clearCart();
        setCart(null);
        return { success: true };
      } else {
        // Guest user - clear localStorage
        localStorage.removeItem('guestCart');
        setCart(null);
        return { success: true };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to clear cart'
      };
    } finally {
      setLoading(false);
    }
  };

  const getCartItemCount = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.totalAmount || 0;
  };

  const isInCart = (productId) => {
    if (!cart || !cart.items) return false;
    return cart.items.some(item => item.product._id === productId);
  };

  const getItemQuantity = (productId) => {
    if (!cart || !cart.items) return 0;
    const item = cart.items.find(item => item.product._id === productId);
    return item ? item.quantity : 0;
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const openCart = () => {
    setIsCartOpen(true);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  // Optimistic UI update functions for Blinkit-style instant feedback
  const addItem = useCallback(async (productId, quantity = 1) => {
    // Immediate local state update for optimistic UI
    const optimisticUpdate = (prevCart) => {
      if (!prevCart) {
        // Create new cart if none exists
        return {
          items: [{
            product: { _id: productId },
            quantity: quantity
          }],
          totalAmount: 0 // Will be calculated after product fetch
        };
      }

      const existingItemIndex = prevCart.items.findIndex(item => item.product._id === productId);
      if (existingItemIndex > -1) {
        // Update existing item quantity
        const newItems = [...prevCart.items];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + quantity
        };
        return {
          ...prevCart,
          items: newItems,
          totalAmount: newItems.reduce((total, item) => total + (item.product.price * item.quantity), 0)
        };
      } else {
        // Add new item (product details will be fetched)
        return {
          ...prevCart,
          items: [...prevCart.items, { product: { _id: productId }, quantity }],
          totalAmount: prevCart.totalAmount || 0
        };
      }
    };

    // Optimistic update
    setCart(optimisticUpdate);

    // Background sync
    try {
      const result = await addToCart(productId, quantity);
      if (!result.success) {
        // Revert on failure
        setCart(cart);
        return result;
      }
    } catch (error) {
      // Revert on error
      setCart(cart);
      return { success: false, message: error.message };
    }

    return { success: true };
  }, [cart, addToCart]);

  const updateQty = useCallback(async (productId, quantity) => {
    // Immediate local state update
    const optimisticUpdate = (prevCart) => {
      if (!prevCart || !prevCart.items) return prevCart;

      const newItems = prevCart.items.map(item => {
        if (item.product._id === productId) {
          if (quantity <= 0) {
            // Remove item
            return null;
          }
          return { ...item, quantity };
        }
        return item;
      }).filter(Boolean);

      return {
        ...prevCart,
        items: newItems,
        totalAmount: newItems.reduce((total, item) => total + (item.product.price * item.quantity), 0)
      };
    };

    // Optimistic update
    setCart(optimisticUpdate);

    // Background sync
    try {
      let result;
      if (quantity <= 0) {
        result = await removeFromCart(productId);
      } else {
        result = await updateCartItem(productId, quantity);
      }
      if (!result.success) {
        // Revert on failure
        setCart(cart);
        return result;
      }
    } catch (error) {
      // Revert on error
      setCart(cart);
      return { success: false, message: error.message };
    }

    return { success: true };
  }, [cart, updateCartItem, removeFromCart]);

  const removeItem = useCallback(async (productId) => {
    // Immediate local state update
    const optimisticUpdate = (prevCart) => {
      if (!prevCart || !prevCart.items) return prevCart;

      const newItems = prevCart.items.filter(item => item.product._id !== productId);
      return {
        ...prevCart,
        items: newItems,
        totalAmount: newItems.reduce((total, item) => total + (item.product.price * item.quantity), 0)
      };
    };

    // Optimistic update
    setCart(optimisticUpdate);

    // Background sync
    try {
      const result = await removeFromCart(productId);
      if (!result.success) {
        // Revert on failure
        setCart(cart);
        return result;
      }
    } catch (error) {
      // Revert on error
      setCart(cart);
      return { success: false, message: error.message };
    }

    return { success: true };
  }, [cart, removeFromCart]);

  const value = {
    cart,
    loading,
    isCartOpen,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    loadCart,
    getCartItemCount,
    getCartTotal,
    isInCart,
    getItemQuantity,
    toggleCart,
    openCart,
    closeCart,
    // New optimistic UI methods
    addItem,
    updateQty,
    removeItem
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

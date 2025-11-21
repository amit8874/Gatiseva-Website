// Example API call for /cart/update
// This demonstrates how to update cart quantity via API

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

// Example: Update cart item quantity
const updateCartItem = async (productId, quantity) => {
  try {
    const token = localStorage.getItem('token'); // For authenticated users

    const response = await axios.put(
      `${API_BASE_URL}/cart/${productId}`,
      { quantity },
      {
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        }
      }
    );

    console.log('Cart updated successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating cart:', error.response?.data || error.message);
    throw error;
  }
};

// Usage examples:
// Update quantity to 3
// updateCartItem('product_id_here', 3);

// Remove item (set quantity to 0)
// updateCartItem('product_id_here', 0);

// Increment quantity
// updateCartItem('product_id_here', currentQuantity + 1);

// Decrement quantity
// updateCartItem('product_id_here', currentQuantity - 1);

// API Endpoint Details:
// Method: PUT
// URL: /api/cart/:productId
// Headers:
//   - Content-Type: application/json
//   - Authorization: Bearer <token> (for authenticated users)
// Body:
//   {
//     "quantity": number (0 to remove item)
//   }
// Response:
//   {
//     "success": true,
//     "data": {
//       "items": [...],
//       "totalAmount": number,
//       ...
//     }
//   }

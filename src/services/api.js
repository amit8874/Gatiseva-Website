import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  adminLogin: (credentials) => api.post('/auth/admin/login', credentials),
  logout: () => api.post('/auth/logout'),
};

// Product APIs
export const productAPI = {
  getProducts: (params) => api.get('/products', { params }),
  getAllProducts: () => api.get('/products', { params: { limit: 100 } }),
  getProductById: (id) => api.get(`/products/${id}`),
  createProduct: (productData) => api.post('/products', productData),
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/products/${id}`),
  searchProducts: (query) => api.get('/products/search', { params: { query } }),
  getProductsByCategory: (categoryId) => api.get(`/products/category/${categoryId}`),
  getProductsByCategoryName: (categoryName) => api.get(`/products/category/${categoryName}`),
  getProductsByCategorySlug: (slug) => api.get(`/products/category/slug/${slug}`),
};

// Category APIs
export const categoryAPI = {
  getCategories: () => api.get('/categories'),
  getAllCategories: () => api.get('/categories'),
  getCategoryById: (id) => api.get(`/categories/${id}`),
  getCategoryBySlug: (slug) => api.get(`/categories/${slug}`),
  createCategory: (categoryData) => api.post('/categories', categoryData),
  updateCategory: (id, categoryData) => api.put(`/categories/${id}`, categoryData),
  deleteCategory: (id) => api.delete(`/categories/${id}`),
};

// Subcategory APIs
export const subcategoryAPI = {
  getSubcategories: () => api.get('/subcategories'),
  getAllSubcategories: () => api.get('/subcategories'),
  getSubcategoryById: (id) => api.get(`/subcategories/${id}`),
  getSubcategoriesByCategory: (categoryId) => api.get(`/subcategories/category/${categoryId}`),
};

// Cart APIs
export const cartAPI = {
  getCart: () => api.get('/cart'),
  addToCart: (itemData) => api.post('/cart', itemData),
  updateCartItem: (productId, quantity) => api.put(`/cart/${productId}`, { quantity }),
  removeFromCart: (productId) => api.delete(`/cart/${productId}`),
  clearCart: () => api.delete('/cart'),
};

// Order APIs
export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getUserOrders: () => api.get('/orders'),
  getOrderById: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  getAllOrders: () => api.get('/orders/admin/all'),
};

// Banner APIs
export const bannerAPI = {
  getBanners: () => api.get('/banners'),
  getBannerById: (id) => api.get(`/banners/${id}`),
  createBanner: (bannerData) => api.post('/banners', bannerData),
  updateBanner: (id, bannerData) => api.put(`/banners/${id}`, bannerData),
  deleteBanner: (id) => api.delete(`/banners/${id}`),
};

// Admin APIs
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  bulkUploadProducts: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/admin/products/bulk-upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getAdminProducts: () => api.get('/admin/products'),
  getAdminCategories: () => api.get('/admin/categories'),
  getAdminOrders: () => api.get('/admin/orders'),
  getAdminUsers: () => api.get('/admin/users'),
};

export default api;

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
  createProduct: (productData) => {
    return api.post('/products', productData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/products/${id}`),
  searchProducts: (query) => api.get('/products/search', { params: { q: query } }),
  getProductsByCategory: (categoryId) => api.get(`/products/category/${categoryId}`),
};

// Category APIs
export const categoryAPI = {
  getCategories: () => api.get('/categories'),
  getAllCategories: () => api.get('/categories'),
  getCategoryById: (id) => api.get(`/categories/${id}`),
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
  createSubcategory: (subcategoryData) => {
    const formData = new FormData();
    formData.append('name', subcategoryData.name);
    formData.append('description', subcategoryData.description);
    formData.append('category', subcategoryData.category);
    if (subcategoryData.image) {
      formData.append('image', subcategoryData.image);
    }
    return api.post('/subcategories', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  updateSubcategory: (id, subcategoryData) => {
    const formData = new FormData();
    if (subcategoryData.name) formData.append('name', subcategoryData.name);
    if (subcategoryData.description) formData.append('description', subcategoryData.description);
    if (subcategoryData.category) formData.append('category', subcategoryData.category);
    if (subcategoryData.isActive !== undefined) formData.append('isActive', subcategoryData.isActive);
    if (subcategoryData.image) {
      formData.append('image', subcategoryData.image);
    }
    return api.put(`/subcategories/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deleteSubcategory: (id) => api.delete(`/subcategories/${id}`),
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
    formData.append('excelFile', file);
    return api.post('/admin/products/upload-excel', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  bulkUploadImages: (file) => {
    const formData = new FormData();
    formData.append('zipFile', file);
    return api.post('/admin/products/bulk-upload-images', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getAdminProducts: () => api.get('/admin/products'),
  getAdminCategories: () => api.get('/admin/categories'),
  getAdminOrders: () => api.get('/admin/orders'),
  getAdminUsers: () => api.get('/admin/users'),
};

export default api;

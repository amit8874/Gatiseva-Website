import express from 'express';
import {
  getProducts,
  getProductById,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getProductsByCategoryName,
  getProductsByCategorySlug,
  searchProducts
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadProductImages } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// -------------------------------------
// PUBLIC ROUTES (specific first)
// -------------------------------------

router.get('/', getProducts);
router.get('/search', searchProducts);

// Category routes (ORDER IMPORTANT)
router.get('/category/id/:categoryId', getProductsByCategory);
router.get('/category/slug/:slug', getProductsByCategorySlug);     // <-- specific first
router.get('/category/:categoryName', getProductsByCategoryName); // <-- general last

// Product detail routes
router.get('/:slug', getProductBySlug);
router.get('/id/:id', getProductById);
router.get('/slug/:slug', getProductBySlug);

// -------------------------------------
// ADMIN ROUTES
// -------------------------------------
router.post('/', protect, admin, uploadProductImages, createProduct);
router.put('/:id', protect, admin, uploadProductImages, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

export default router;

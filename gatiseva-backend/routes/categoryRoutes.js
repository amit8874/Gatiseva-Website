import express from 'express';
import {
  getCategories,
  getCategoryById,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadCategoryImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getCategories);
router.get('/id/:id', getCategoryById);
router.get('/:slug', getCategoryBySlug);

// Admin routes
router.post('/', protect, admin, uploadCategoryImage, createCategory);
router.put('/:id', protect, admin, uploadCategoryImage, updateCategory);
router.delete('/:id', protect, admin, deleteCategory);

export default router;

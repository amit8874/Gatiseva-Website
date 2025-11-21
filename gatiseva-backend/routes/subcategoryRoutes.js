import express from 'express';
import {
  getSubcategories,
  getSubcategoryById,
  getSubcategoriesByCategory,
  createSubcategory,
  updateSubcategory,
  deleteSubcategory
} from '../controllers/subcategoryController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadCategoryImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getSubcategories);
router.get('/id/:id', getSubcategoryById);
router.get('/category/:categoryId', getSubcategoriesByCategory);

// Admin routes
router.post('/', protect, admin, uploadCategoryImage, createSubcategory);
router.put('/:id', protect, admin, uploadCategoryImage, updateSubcategory);
router.delete('/:id', protect, admin, deleteSubcategory);

export default router;

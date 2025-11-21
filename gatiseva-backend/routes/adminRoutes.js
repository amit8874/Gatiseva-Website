import express from 'express';
import {
  getDashboardStats,
  bulkUploadProducts,
  getAdminProducts,
  getAdminCategories,
  getAdminOrders,
  getAdminUsers
} from '../controllers/adminController.js';
import { bulkUploadImages } from '../controllers/productController.js';
import { adminAuth } from '../middleware/authMiddleware.js';
import { uploadExcel, uploadZip } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// All admin routes require admin authentication
router.get('/dashboard', adminAuth, getDashboardStats);
router.post('/products/upload-excel', adminAuth, uploadExcel, bulkUploadProducts);
router.post('/products/bulk-upload-images', adminAuth, uploadZip, bulkUploadImages);
router.get('/products', adminAuth, getAdminProducts);
router.get('/categories', adminAuth, getAdminCategories);
router.get('/orders', adminAuth, getAdminOrders);
router.get('/users', adminAuth, getAdminUsers);

export default router;

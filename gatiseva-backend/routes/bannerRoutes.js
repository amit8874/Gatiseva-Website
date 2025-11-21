import express from 'express';
import {
  getBanners,
  getBannerById,
  createBanner,
  updateBanner,
  deleteBanner
} from '../controllers/bannerController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadBannerImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getBanners);
router.get('/:id', getBannerById);

// Admin routes
router.post('/', protect, admin, uploadBannerImage, createBanner);
router.put('/:id', protect, admin, uploadBannerImage, updateBanner);
router.delete('/:id', protect, admin, deleteBanner);

export default router;

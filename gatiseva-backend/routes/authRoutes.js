import express from 'express';
import { register, login, logout, adminLogin } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// User routes
router.post('/register', register);
router.post('/login', login);
router.post('/logout', protect, logout);

// Admin routes
router.post('/admin/login', adminLogin);

export default router;

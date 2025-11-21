import express from 'express';
import {
  getAllStores,
  createStore,
  updateStore,
  deleteStore,
  toggleStoreStatus,
  getStoreById
} from '../controllers/storeController.js';

import { uploadSingle } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getAllStores);

router.get('/:id', getStoreById);

router.post('/', uploadSingle, createStore);

router.put('/:id', uploadSingle, updateStore);

router.delete('/:id', deleteStore);

router.put('/:id/status', toggleStoreStatus);

export default router;

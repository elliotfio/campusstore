import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getMyProducts,
  getProductById,
  getProducts,
  updateProduct
} from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getProducts);
router.get('/mine', protect, getMyProducts);
router.get('/:id', getProductById);
router.post('/', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, deleteProduct);

export default router;

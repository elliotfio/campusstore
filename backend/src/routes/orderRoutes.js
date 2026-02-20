import { Router } from 'express';
import {
  createOrderFromCart,
  getAllOrders,
  getMyOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/', protect, createOrderFromCart);
router.get('/my', protect, getMyOrders);
router.get('/', protect, authorize('admin'), getAllOrders);
router.patch('/:id/status', protect, authorize('admin'), updateOrderStatus);

export default router;

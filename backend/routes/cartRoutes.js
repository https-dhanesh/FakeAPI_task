import express from 'express';
import { getCart, addItemToCart, deleteItemFromCart, updateItemQuantity, checkout } from '../controllers/cartController.js';

const router = express.Router();

router.get('/', getCart);
router.post('/', addItemToCart);
router.delete('/:id', deleteItemFromCart);
router.post('/checkout', checkout);
router.patch('/', updateItemQuantity);

export default router;
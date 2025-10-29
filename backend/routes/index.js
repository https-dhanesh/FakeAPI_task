
import express from 'express';
import productRoutes from './productRoutes.js';
import cartRoutes from './cartRoutes.js';

const router = express.Router();

router.use('/products', productRoutes);
router.use('/cart', cartRoutes);

export default router;
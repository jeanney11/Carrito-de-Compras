import express from 'express';
import { addProduct, getProducts, deleteProduct } from '../controllers/Product.controller.js';

const router = express.Router();

router.get('/', getProducts);
router.post('/',addProduct);
router.delete('/:id', deleteProduct);


export default router;

import { Router } from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productsController';

const router = Router();

// GET /products - Get all products
router.get('/', getProducts);

// GET /products/:id - Get a single product by ID
router.get('/:id', getProductById);

// POST /products - Create a new product
router.post('/', createProduct);

// PUT /products/:id - Update a product
router.put('/:id', updateProduct);

// DELETE /products/:id - Delete a product
router.delete('/:id', deleteProduct);

export default router;

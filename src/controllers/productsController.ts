import { Request, Response } from 'express';
import productsData from 'mock/products.json';

// Define interface for product structure
interface Sale {
  type: string;
  percent?: number;
  amount?: number;
}

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  categoryId: string[];
  variantId: string[];
  sale?: Sale;
}

// Use products data from JSON file
let products: Product[] = [...productsData];

// Get all products
export const getProducts = (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    data: products
  });
};

// Get a single product by ID
export const getProductById = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    res.status(404).json({
      success: false,
      message: 'Product not found'
    });
    return;
  }
  
  res.status(200).json({
    success: true,
    data: product
  });
};

// Create a new product
export const createProduct = (req: Request, res: Response): void => {
  const { name, price, image, description, categoryId, variantId, sale } = req.body;
  
  if (!name || !price || !image || !description || !categoryId || !variantId) {
    res.status(400).json({
      success: false,
      message: 'Name, price, image, description, categoryId, and variantId are required'
    });
    return;
  }
  
  const newProduct = {
    id: products.length + 1,
    name,
    price,
    image,
    description,
    categoryId,
    variantId,
    sale
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    data: newProduct
  });
};

// Update a product
export const updateProduct = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    res.status(404).json({
      success: false,
      message: 'Product not found'
    });
    return;
  }
  
  const { name, price, image, description, categoryId, variantId, sale } = req.body;
  
  if (name) products[productIndex].name = name;
  if (price) products[productIndex].price = price;
  if (image) products[productIndex].image = image;
  if (description) products[productIndex].description = description;
  if (categoryId) products[productIndex].categoryId = categoryId;
  if (variantId) products[productIndex].variantId = variantId;
  if (sale !== undefined) products[productIndex].sale = sale;
  
  res.status(200).json({
    success: true,
    data: products[productIndex]
  });
};

// Delete a product
export const deleteProduct = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    res.status(404).json({
      success: false,
      message: 'Product not found'
    });
    return;
  }
  
  const deletedProduct = products.splice(productIndex, 1)[0];
  
  res.status(200).json({
    success: true,
    data: deletedProduct
  });
};

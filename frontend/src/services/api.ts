import axios from 'axios';
import { Product, ProductCreate, ProductUpdate, CartItem, CartItemCreate } from '../types/Product';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productService = {
  // Get all products
  getProducts: async (): Promise<Product[]> => {
    const response = await api.get('/products/');
    return response.data;
  },

  // Get a specific product
  getProduct: async (id: number): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Create a new product
  createProduct: async (product: ProductCreate): Promise<Product> => {
    const response = await api.post('/products/', product);
    return response.data;
  },

  // Update a product
  updateProduct: async (id: number, product: ProductUpdate): Promise<Product> => {
    const response = await api.put(`/products/${id}`, product);
    return response.data;
  },

  // Delete a product
  deleteProduct: async (id: number): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};

export const cartService = {
  // Add item to cart
  addToCart: async (cartItem: CartItemCreate): Promise<CartItem> => {
    const response = await api.post('/cart/', cartItem);
    return response.data;
  },

  // Get all cart items
  getCartItems: async (): Promise<CartItem[]> => {
    const response = await api.get('/cart/');
    return response.data;
  },

  // Remove item from cart
  removeFromCart: async (cartItemId: number): Promise<void> => {
    await api.delete(`/cart/${cartItemId}`);
  },

  // Update cart item quantity
  updateCartItemQuantity: async (cartItemId: number, quantity: number): Promise<CartItem> => {
    const response = await api.put(`/cart/${cartItemId}?quantity=${quantity}`);
    return response.data;
  },
};

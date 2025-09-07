import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import { Product, ProductCreate, ProductUpdate, CartItem } from './types/Product';
import { productService, cartService } from './services/api';
import ProductCard from './components/ProductCard';
import AddProductModal from './components/AddProductModal';
import EditProductModal from './components/EditProductModal';
import ProductDetailsModal from './components/ProductDetailsModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Cart from './components/Cart';
import './App.css';

// Set the app element for react-modal
Modal.setAppElement('#root');

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Fetch products and cart items on component mount
  useEffect(() => {
    fetchProducts();
    fetchCartItems();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products. Make sure the API server is running.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCartItems = async () => {
    try {
      const data = await cartService.getCartItems();
      setCartItems(data);
    } catch (err) {
      console.error('Error fetching cart items:', err);
    }
  };

  const handleAddProduct = async (productData: ProductCreate) => {
    try {
      const newProduct = await productService.createProduct(productData);
      setProducts(prev => [...prev, newProduct]);
      setShowAddModal(false);
      setError(null); // Clear any previous errors
    } catch (err) {
      setError('Failed to create product. Please try again.');
      console.error('Error creating product:', err);
    }
  };

  const handleEditProduct = async (id: number, productData: ProductUpdate) => {
    try {
      const updatedProduct = await productService.updateProduct(id, productData);
      setProducts(prev => prev.map(p => p.id === id ? updatedProduct : p));
      setShowEditModal(false);
      setSelectedProduct(null);
      setError(null); // Clear any previous errors
    } catch (err) {
      setError('Failed to update product. Please try again.');
      console.error('Error updating product:', err);
    }
  };

  const handleDeleteProduct = async () => {
    if (!selectedProduct) return;

    try {
      await productService.deleteProduct(selectedProduct.id);
      setProducts(prev => prev.filter(p => p.id !== selectedProduct.id));
      setShowDeleteModal(false);
      setSelectedProduct(null);
      setError(null); // Clear any previous errors
    } catch (err) {
      setError('Failed to delete product. Please try again.');
      console.error('Error deleting product:', err);
    }
  };

  // Cart-related handlers
  const handleAddToCart = async (product: Product) => {
    try {
      await cartService.addToCart({ product_id: product.id, quantity: 1 });
      await fetchCartItems(); // Refresh cart items
      setError(null);
    } catch (err) {
      setError('Failed to add item to cart. Please try again.');
      console.error('Error adding to cart:', err);
    }
  };

  const handleRemoveFromCart = async (cartItemId: number) => {
    try {
      await cartService.removeFromCart(cartItemId);
      await fetchCartItems(); // Refresh cart items
      setError(null);
    } catch (err) {
      setError('Failed to remove item from cart. Please try again.');
      console.error('Error removing from cart:', err);
    }
  };

  const handleUpdateCartQuantity = async (cartItemId: number, quantity: number) => {
    try {
      await cartService.updateCartItemQuantity(cartItemId, quantity);
      await fetchCartItems(); // Refresh cart items
      setError(null);
    } catch (err) {
      setError('Failed to update cart quantity. Please try again.');
      console.error('Error updating cart quantity:', err);
    }
  };

  const openViewModal = (product: Product) => {
    setSelectedProduct(product);
    setShowDetailsModal(true);
  };

  const openEditModal = (product: Product) => {
    setSelectedProduct(product);
    setShowEditModal(true);
  };

  const openDeleteModal = (product: Product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">Product Management</h1>

        <div className="toolbar">
          <div className="search-container">
            <div className="search-box">
              <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.17">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <button
            className="add-button"
            onClick={() => setShowAddModal(true)}
          >
            <span>Add Product</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.17">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>

        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <div className="products-grid">
            {filteredProducts.length === 0 ? (
              <div className="no-products">
                {searchTerm ? 'No products found matching your search.' : 'No products available. Add some products to get started!'}
              </div>
            ) : (
              filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onView={openViewModal}
                  onEdit={openEditModal}
                  onDelete={openDeleteModal}
                  onAddToCart={handleAddToCart}
                />
              ))
            )}
          </div>
        )}
      </div>

      {/* Modals */}
      <AddProductModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddProduct}
      />

      <EditProductModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedProduct(null);
        }}
        onSubmit={handleEditProduct}
        product={selectedProduct}
      />

      <ProductDetailsModal
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedProduct(null);
        }}
        product={selectedProduct}
      />

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedProduct(null);
        }}
        onConfirm={handleDeleteProduct}
        product={selectedProduct}
      />

      {/* Cart Component */}
      <Cart
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateCartQuantity}
      />
    </div>
  );
}

export default App;

import React from 'react';
import { Product } from '../types/Product';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onView, onEdit, onDelete }) => {
  return (
    <div className="product-card">
      <div className="product-card-header">
        <h4>{product.name}</h4>
      </div>

      <div className="product-card-content">
        <p className="product-description">
          {product.description || 'No description available'}
        </p>

        <div className="product-info">
          <span className="product-stock">Stock: {product.stock}</span>
          <span className="product-price">${product.price}</span>
        </div>
      </div>

      <div className="product-card-actions">
        <button className="btn btn-view" onClick={() => onView(product)}>
          <span>View</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>

        <button className="btn btn-edit" onClick={() => onEdit(product)}>
          <span>Edit</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="m18.5 2.5-1 1L22 8l-1-1"/>
          </svg>
        </button>

        <button className="btn btn-delete" onClick={() => onDelete(product)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18"/>
            <path d="M19 6v14c0 1-1 2-2 2H7c0-1-1-2-1-2V6"/>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
            <path d="M10 11v6"/>
            <path d="M14 11v6"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

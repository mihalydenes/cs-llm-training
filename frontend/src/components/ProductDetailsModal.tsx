import React from 'react';
import Modal from 'react-modal';
import { Product } from '../types/Product';
import './ProductModal.css';

interface ProductDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ isOpen, onClose, product }) => {
  if (!product) return null;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="modal-content"
      overlayClassName="modal-overlay"
      contentLabel="Product Details"
    >
      <div className="modal-dialog">
        <div className="modal-frame">
          <button className="close-button" onClick={onClose}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <h2 className="modal-title">Product Details</h2>

          <div className="product-details">
            <h3 className="product-name">{product.name}</h3>

            <p className="product-description-full">
              {product.description || 'No description available'}
            </p>

            <div className="separator"></div>

            <div className="detail-row">
              <span className="detail-label">Price:</span>
              <span className="detail-value price">${product.price}</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Stock:</span>
              <span className="detail-value">{product.stock} units</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Product ID:</span>
              <span className="detail-value id">{product.id}</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ProductDetailsModal;

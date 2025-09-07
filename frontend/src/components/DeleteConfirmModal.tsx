import React from 'react';
import Modal from 'react-modal';
import { Product } from '../types/Product';
import './ProductModal.css';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  product: Product | null;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({ isOpen, onClose, onConfirm, product }) => {
  if (!product) return null;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="modal-content delete-modal"
      overlayClassName="modal-overlay"
      contentLabel="Delete Product"
    >
      <div className="modal-dialog">
        <div className="modal-frame">
          <h2 className="modal-title">Delete Product</h2>

          <p className="delete-message">
            Are you sure you want to delete "{product.name}"? This action cannot be undone.
          </p>

          <div className="modal-actions">
            <button type="button" className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={onConfirm}>
              Delete Product
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;

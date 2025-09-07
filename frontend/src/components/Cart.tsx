import React, { useState } from 'react';
import { CartItem } from '../types/Product';
import './Cart.css';

interface CartProps {
  cartItems: CartItem[];
  onRemoveItem: (cartItemId: number) => void;
  onUpdateQuantity: (cartItemId: number, quantity: number) => void;
}

const Cart: React.FC<CartProps> = ({ cartItems, onRemoveItem, onUpdateQuantity }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const handleQuantityChange = (cartItemId: number, newQuantity: number) => {
    if (newQuantity > 0) {
      onUpdateQuantity(cartItemId, newQuantity);
    }
  };

  return (
    <div className={`cart ${isExpanded ? 'cart-expanded' : ''}`}>
      <div className="cart-header" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="cart-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="m1 1 4 4 l0 0 c-.6 0-1 .4-1 1v1c0 .6.4 1 1 1h14l-4-10H6"/>
          </svg>
          {getTotalItems() > 0 && (
            <span className="cart-badge">{getTotalItems()}</span>
          )}
        </div>
        <div className="cart-title">
          <span>Shopping Cart</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`cart-arrow ${isExpanded ? 'cart-arrow-up' : ''}`}
          >
            <polyline points="6,9 12,15 18,9"/>
          </svg>
        </div>
      </div>

      {isExpanded && (
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              Your cart is empty
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <h4>{item.product.name}</h4>
                      <p>${item.product.price}</p>
                    </div>
                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button
                          className="quantity-btn"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button
                          className="quantity-btn"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="cart-total">
                <strong>Total: ${getTotalPrice().toFixed(2)}</strong>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Cart;

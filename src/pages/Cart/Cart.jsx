import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../App';
import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart } = useApp();

  const subtotal = cart.reduce((s, c) => s + c.price, 0);
  const tax      = subtotal * 0.08;
  const total    = subtotal + tax;

  const handleRemove = (car) => {
    removeFromCart(car._id);
    toast(`${car.brand} ${car.model} removed`);
  };

  if (cart.length === 0) return (
    <div className="cart-empty">
      <span className="empty-icon">🚗</span>
      <h2>Your cart is empty</h2>
      <p>Add some cars and they'll appear here.</p>
      <Link to="/cars" className="btn-primary">Browse Cars <FiArrowRight /></Link>
    </div>
  );

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <span className="section-eyebrow">Your Selection</span>
          <h1 className="section-title">Shopping Cart</h1>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.map(car => (
              <div key={car._id} className="cart-item">
                <img
                  src={`https://source.unsplash.com/200x130/?${car.brand},car`}
                  alt={car.model}
                  className="ci-img"
                />
                <div className="ci-info">
                  <p className="ci-brand">{car.brand}</p>
                  <h3 className="ci-model">{car.model}</h3>
                  <div className="ci-meta">
                    <span>{car.year}</span>
                    <span>{car.fuelType}</span>
                    <span>{car.transmission}</span>
                  </div>
                </div>
                <div className="ci-right">
                  <span className="ci-price">${car.price.toLocaleString()}</span>
                  <button className="ci-remove" onClick={() => handleRemove(car)} aria-label="Remove">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal ({cart.length} {cart.length===1?'vehicle':'vehicles'})</span>
                <span>${subtotal.toLocaleString(undefined, {maximumFractionDigits:0})}</span>
              </div>
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toLocaleString(undefined, {maximumFractionDigits:0})}</span>
              </div>
              <div className="summary-row">
                <span>Delivery</span>
                <span className="free">Free</span>
              </div>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${total.toLocaleString(undefined, {maximumFractionDigits:0})}</span>
            </div>
            <button className="btn-primary checkout-btn">
              <FiShoppingBag /> Proceed to Checkout
            </button>
            <Link to="/cars" className="continue-link">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

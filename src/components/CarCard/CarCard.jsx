import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../App';
import toast from 'react-hot-toast';
import {
  FiHeart, FiShoppingCart, FiZap, FiDroplet, FiSettings
} from 'react-icons/fi';
import './CarCard.css';

export default function CarCard({ car }) {
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  const wishlisted = isWishlisted(car._id);

  const handleCart = (e) => {
    e.preventDefault();
    addToCart(car);
    toast.success(`${car.brand} ${car.model} added to cart`);
  };

  const handleWish = (e) => {
    e.preventDefault();
    toggleWishlist(car);
    toast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist ❤️');
  };

  return (
    <Link to={`/cars/${car._id}`} className="car-card">
      {/* Image */}
      <div className="card-img-wrap">
        <img
          src={car.image || `https://source.unsplash.com/600x380/?${car.brand},car`}
          alt={`${car.brand} ${car.model}`}
          className="card-img"
          loading="lazy"
        />
        {car.isNew && <span className="card-badge new">New</span>}
        {car.discount > 0 && (
          <span className="card-badge deal">−{car.discount}%</span>
        )}

        {/* Wishlist btn */}
        <button
          className={`wish-btn${wishlisted ? ' active' : ''}`}
          onClick={handleWish}
          aria-label="Wishlist"
        >
          <FiHeart />
        </button>
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="card-meta">
          <span className="card-year">{car.year}</span>
          <span className="card-fuel">{car.fuelType || 'Petrol'}</span>
        </div>

        <h3 className="card-title">
          {car.brand} <span>{car.model}</span>
        </h3>

        {/* Specs row */}
        <div className="card-specs">
          <div className="spec-item">
            <FiZap />
            <span>{car.horsepower || '—'} hp</span>
          </div>
          <div className="spec-item">
            <FiDroplet />
            <span>{car.mileage || '—'} mpg</span>
          </div>
          <div className="spec-item">
            <FiSettings />
            <span>{car.transmission || 'Auto'}</span>
          </div>
        </div>

        {/* Price + CTA */}
        <div className="card-footer">
          <div className="card-price">
            {car.discount > 0 && (
              <span className="price-original">
                ${(car.price * (100 / (100 - car.discount))).toLocaleString()}
              </span>
            )}
            <span className="price-main">${car.price?.toLocaleString()}</span>
          </div>
          <button className="cart-btn" onClick={handleCart} aria-label="Add to cart">
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </Link>
  );
}

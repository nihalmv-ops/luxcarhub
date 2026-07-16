import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../App';
import CarCard from '../../components/CarCard/CarCard';
import { FiArrowRight } from 'react-icons/fi';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist } = useApp();

  if (wishlist.length === 0) return (
    <div className="wish-empty">
      <span className="empty-icon">❤️</span>
      <h2>Your wishlist is empty</h2>
      <p>Save cars you love and find them here later.</p>
      <Link to="/cars" className="btn-primary">Browse Cars <FiArrowRight /></Link>
    </div>
  );

  return (
    <div className="wish-page container">
      <div className="wish-header">
        <span className="section-eyebrow">Saved</span>
        <h1 className="section-title">My Wishlist <span className="wish-count">({wishlist.length})</span></h1>
      </div>
      <div className="wish-grid">
        {wishlist.map(car => <CarCard key={car._id} car={car} />)}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../App';
import toast from 'react-hot-toast';
import {
  FiHeart, FiShoppingCart, FiZap, FiDroplet, FiSettings,
  FiCheck, FiArrowLeft, FiShare2
} from 'react-icons/fi';
import { getCarById, getCarImages } from '../../data/cars';
import './CarDetail.css';

// Car data (including description/color/seats/features) now lives in
// src/data/cars.js. Previously this file only defined 4 of the 10 cars
// shown on the Cars page, so navigating to cars 5–10 hit "Car not found".

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  const [activeImg, setActiveImg] = useState(0);

  const car = getCarById(id);
  if (!car) return (
    <div className="detail-notfound container">
      <h2>Car not found</h2>
      <button className="btn-primary" onClick={() => navigate('/cars')}>Back to Cars</button>
    </div>
  );

  const wishlisted = isWishlisted(car._id);

  const images = getCarImages(car);

  const specs = [
    { label: 'Horsepower', value: `${car.horsepower} hp`, icon: <FiZap /> },
    { label: 'Fuel',       value: car.fuelType,           icon: <FiDroplet /> },
    { label: 'Gearbox',    value: car.transmission,        icon: <FiSettings /> },
    { label: 'Seats',      value: car.seats,              icon: '🪑' },
    { label: 'Year',       value: car.year,               icon: '📅' },
    { label: 'Color',      value: car.color,              icon: '🎨' },
  ];

  const features = car.features;

  const handleCart = () => { addToCart(car); toast.success('Added to cart!'); };
  const handleWish = () => { toggleWishlist(car); toast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist ❤️'); };

  return (
    <div className="detail-page">
      <div className="container">
        {/* Back */}
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </button>

        <div className="detail-grid">
          {/* ── Gallery ── */}
          <div className="gallery">
            <div className="main-img-wrap">
              <img src={images[activeImg]} alt={`${car.brand} ${car.model}`} className="main-img" />
              {car.isNew && <span className="detail-badge">New Arrival</span>}
            </div>
            <div className="thumbs">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`thumb${activeImg===i?' active':''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img} alt={`View ${i+1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* ── Info ── */}
          <div className="detail-info">
            <div className="di-header">
              <div>
                <p className="di-brand">{car.brand}</p>
                <h1 className="di-model">{car.model}</h1>
              </div>
              <button className="share-btn" aria-label="Share"><FiShare2 /></button>
            </div>

            {/* Price */}
            <div className="di-price-block">
              {car.discount > 0 && (
                <span className="di-old-price">
                  ${(car.price * (100/(100-car.discount))).toLocaleString(undefined, {maximumFractionDigits:0})}
                </span>
              )}
              <span className="di-price">${car.price.toLocaleString()}</span>
              {car.discount > 0 && <span className="di-savings">Save {car.discount}%</span>}
            </div>

            <p className="di-desc">{car.description}</p>

            {/* Specs */}
            <div className="di-specs">
              {specs.map(s => (
                <div key={s.label} className="di-spec">
                  <span className="di-spec-icon">{s.icon}</span>
                  <div>
                    <p className="di-spec-label">{s.label}</p>
                    <p className="di-spec-val">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="di-features">
              <p className="di-feat-title">Key Features</p>
              <div className="di-feat-list">
                {features.map(f => (
                  <div key={f} className="di-feat-item">
                    <FiCheck className="feat-check" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="di-actions">
              <button className="btn-primary di-cart" onClick={handleCart}>
                <FiShoppingCart /> Add to Cart
              </button>
              <button className={`wish-action${wishlisted?' active':''}`} onClick={handleWish}>
                <FiHeart />
              </button>
            </div>

            <p className="di-note">✓ Free nationwide delivery &nbsp;·&nbsp; ✓ 30-day returns &nbsp;·&nbsp; ✓ Verified listing</p>
          </div>
        </div>
      </div>
    </div>
  );
}

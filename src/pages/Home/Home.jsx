import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CarCard from '../../components/CarCard/CarCard';
import {
  FiSearch, FiArrowRight, FiShield, FiAward, FiTrendingUp, FiMapPin
} from 'react-icons/fi';
import { CARS, BRAND_LIST } from '../../data/cars';
import { STATS, WHY_US, QUICK_SEARCH_TAGS } from '../../data/siteContent';
import './Home.css';

// All car, stat, and copy data now lives in src/data — see cars.js
// and siteContent.js. This keeps Home/Cars/CarDetail in sync instead
// of each page carrying its own (previously inconsistent) copy.
const BRANDS = BRAND_LIST;

// Maps the icon key stored in siteContent.js's WHY_US to an actual
// react-icons component (icons can't be serialized into plain data).
const WHY_ICON_MAP = {
  shield: <FiShield />,
  award: <FiAward />,
  trending: <FiTrendingUp />,
  map: <FiMapPin />,
};
const WHY = WHY_US.map((w) => ({ ...w, icon: WHY_ICON_MAP[w.icon] }));

export default function Home() {
  const [query, setQuery] = useState('');
  const [fuelFilter, setFuelFilter] = useState('All');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/cars?search=${encodeURIComponent(query)}`);
  };

  const featured = CARS
    .filter(c => (fuelFilter === 'All' ? true : c.fuelType === fuelFilter))
    .slice(0, 6);

  return (
    <div className="home">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
          <img
            src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=80"
            alt="Hero car"
            className="hero-img"
          />
        </div>

        <div className="hero-content container">
          <span className="hero-eyebrow fade-up" style={{ animationDelay: '0.1s' }}>
            ◆ Premium Automotive Marketplace
          </span>
          <h1 className="hero-title fade-up" style={{ animationDelay: '0.2s' }}>
            Find Your<br />
            <span className="hero-accent">Perfect Drive</span>
          </h1>
          <p className="hero-sub fade-up" style={{ animationDelay: '0.3s' }}>
            Explore thousands of verified vehicles from the world's top brands.
            New. Used. Electric. All in one place.
          </p>

          {/* Search bar */}
          <form className="hero-search fade-up" style={{ animationDelay: '0.4s' }} onSubmit={handleSearch}>
            <div className="hs-input-wrap">
              <FiSearch className="hs-icon" />
              <input
                type="text"
                placeholder="Search brand, model or keyword..."
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </div>
            <select className="hs-select">
              <option>All Types</option>
              <option>New</option>
              <option>Used</option>
            </select>
            <button type="submit" className="btn-primary">
              Search <FiArrowRight />
            </button>
          </form>

          {/* Quick tags */}
          <div className="hero-tags fade-up" style={{ animationDelay: '0.5s' }}>
            {QUICK_SEARCH_TAGS.map(t => (
              <button key={t} className="hero-tag" onClick={() => navigate(`/cars?search=${t}`)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div className="stats-bar">
          <div className="container stats-inner">
            {STATS.map(s => (
              <div key={s.label} className="stat-item">
                <span className="stat-val">{s.value}</span>
                <span className="stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRANDS ───────────────────────────────────── */}
      <section className="brands-section">
        <div className="container">
          <p className="brands-label">Trusted brands</p>
          <div className="brands-row">
            {BRANDS.map(b => (
              <Link key={b} to={`/cars?brand=${b}`} className="brand-chip">
                {b}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED CARS ────────────────────────────── */}
      <section className="featured-section container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Top Picks</span>
            <h2 className="section-title">Featured Vehicles</h2>
          </div>
          <div className="fuel-tabs">
            {['All', 'Petrol', 'Electric'].map(f => (
              <button
                key={f}
                className={`fuel-tab${fuelFilter === f ? ' active' : ''}`}
                onClick={() => setFuelFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="cars-grid">
          {featured.map(car => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>

        <div className="section-cta">
          <Link to="/cars" className="btn-ghost">
            View All Cars <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────── */}
      <section className="why-section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Why CarHub</span>
            <h2 className="section-title">The Smarter Way<br />to Buy a Car</h2>
          </div>
          <div className="why-grid">
            {WHY.map(w => (
              <div key={w.title} className="why-card">
                <div className="why-icon">{w.icon}</div>
                <h3 className="why-title">{w.title}</h3>
                <p className="why-desc">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────── */}
      <section className="cta-banner container">
        <div className="cta-inner">
          <div>
            <h2 className="cta-title">Ready to Find Your Car?</h2>
            <p className="cta-sub">Join 50,000+ happy customers who found their perfect drive on CarHub.</p>
          </div>
          <div className="cta-actions">
            <Link to="/cars" className="btn-primary">Browse Cars <FiArrowRight /></Link>
            <Link to="/register" className="btn-ghost">Create Account</Link>
          </div>
        </div>
      </section>

    </div>
  );
}

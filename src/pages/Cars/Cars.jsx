import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import CarCard from '../../components/CarCard/CarCard';
import { FiFilter, FiX, FiChevronDown } from 'react-icons/fi';
import { CARS, BRAND_LIST, FUEL_TYPES } from '../../data/cars';
import './Cars.css';

// Car inventory now lives in src/data/cars.js — a single source shared
// with Home.jsx and CarDetail.jsx (previously this file, Home.jsx, and
// CarDetail.jsx each kept their own separate, inconsistent copy).
const ALL_CARS = CARS;

const BRANDS = ['All', ...BRAND_LIST];
const FUELS = ['All', ...FUEL_TYPES];
const SORTS = ['Default', 'Price: Low → High', 'Price: High → Low', 'Newest', 'Horsepower'];

export default function Cars() {
  const [params]          = useSearchParams();
  const [brand, setBrand] = useState(params.get('brand') || 'All');
  const [fuel, setFuel]   = useState('All');
  const [sort, setSort]   = useState('Default');
  const [maxPrice, setMaxPrice] = useState(600000);
  const [sideOpen, setSideOpen] = useState(false);
  const searchQ = params.get('search') || '';

  const filtered = useMemo(() => {
    let list = [...ALL_CARS];
    if (searchQ) list = list.filter(c =>
      `${c.brand} ${c.model}`.toLowerCase().includes(searchQ.toLowerCase())
    );
    if (brand !== 'All') list = list.filter(c => c.brand === brand);
    if (fuel  !== 'All') list = list.filter(c => c.fuelType === fuel);
    list = list.filter(c => c.price <= maxPrice);
    if (sort === 'Price: Low → High')  list.sort((a,b) => a.price - b.price);
    if (sort === 'Price: High → Low')  list.sort((a,b) => b.price - a.price);
    if (sort === 'Newest')             list.sort((a,b) => b.year  - a.year);
    if (sort === 'Horsepower')         list.sort((a,b) => b.horsepower - a.horsepower);
    return list;
  }, [searchQ, brand, fuel, sort, maxPrice]);

  const resetFilters = () => { setBrand('All'); setFuel('All'); setSort('Default'); setMaxPrice(600000); };

  return (
    <div className="cars-page">
      <div className="cars-hero container">
        <span className="section-eyebrow">Inventory</span>
        <h1 className="section-title">Browse All Cars</h1>
        {searchQ && <p className="search-result-label">Showing results for "<strong>{searchQ}</strong>"</p>}
      </div>

      <div className="cars-layout container">
        {/* ── Sidebar ── */}
        <aside className={`sidebar${sideOpen ? ' open' : ''}`}>
          <div className="sidebar-head">
            <span className="sidebar-title">Filters</span>
            <button className="reset-btn" onClick={resetFilters}>Reset all</button>
          </div>

          {/* Brand */}
          <div className="filter-group">
            <label className="filter-label">Brand</label>
            <div className="filter-chips">
              {BRANDS.map(b => (
                <button key={b} className={`filter-chip${brand===b?' active':''}`} onClick={() => setBrand(b)}>{b}</button>
              ))}
            </div>
          </div>

          {/* Fuel */}
          <div className="filter-group">
            <label className="filter-label">Fuel Type</label>
            <div className="filter-chips">
              {FUELS.map(f => (
                <button key={f} className={`filter-chip${fuel===f?' active':''}`} onClick={() => setFuel(f)}>{f}</button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="filter-group">
            <label className="filter-label">Max Price: <strong>${maxPrice.toLocaleString()}</strong></label>
            <input
              type="range" min={20000} max={600000} step={5000}
              value={maxPrice} onChange={e => setMaxPrice(+e.target.value)}
              className="price-slider"
            />
            <div className="slider-bounds"><span>$20k</span><span>$600k</span></div>
          </div>
        </aside>

        {/* ── Main ── */}
        <div className="cars-main">
          {/* Top bar */}
          <div className="cars-topbar">
            <span className="results-count">{filtered.length} vehicles found</span>
            <div className="topbar-right">
              <div className="sort-wrap">
                <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
                  {SORTS.map(s => <option key={s}>{s}</option>)}
                </select>
                <FiChevronDown className="sort-icon" />
              </div>
              <button className="filter-toggle" onClick={() => setSideOpen(s => !s)}>
                <FiFilter /> Filters
              </button>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="cars-grid-inner">
              {filtered.map(car => <CarCard key={car._id} car={car} />)}
            </div>
          ) : (
            <div className="no-results">
              <span className="no-icon">🚘</span>
              <h3>No cars match your filters</h3>
              <p>Try adjusting or resetting your filters.</p>
              <button className="btn-primary" onClick={resetFilters}>Reset Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../App';
import { FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { NAV_LINKS } from '../../data/siteContent';
import './Navbar.css';

export default function Navbar() {
  const { cart, wishlist, user } = useApp();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery]         = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/cars?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  const links = NAV_LINKS;

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner container">

        {/* Logo */}
        <Link to="/" className="nav-logo">
          <span className="logo-hex">◆</span>
          <span className="logo-name">Car<span>Hub</span></span>
        </Link>

        {/* Desktop links */}
        <nav className="nav-links">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`nav-link${location.pathname === l.to ? ' active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setSearchOpen(s => !s)} aria-label="Search">
            <FiSearch />
          </button>

          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <FiHeart />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>

          <Link to="/cart" className="icon-btn" aria-label="Cart">
            <FiShoppingCart />
            {cart.length > 0 && <span className="badge">{cart.length}</span>}
          </Link>

          <Link to={user ? '/profile' : '/login'} className="nav-signin">
            <FiUser />
            <span>{user ? user.name.split(' ')[0] : 'Sign In'}</span>
          </Link>

          <button className="hamburger" onClick={() => setMenuOpen(s => !s)} aria-label="Menu">
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Search bar dropdown */}
      <div className={`search-bar${searchOpen ? ' open' : ''}`}>
        <form className="container search-form" onSubmit={handleSearch}>
          <FiSearch className="sb-icon" />
          <input
            type="text"
            placeholder="Search make, model, year..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus={searchOpen}
          />
          <button type="submit" className="btn-primary">Search</button>
          <button type="button" className="sb-close" onClick={() => setSearchOpen(false)}>
            <FiX />
          </button>
        </form>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {links.map(l => (
          <Link key={l.to} to={l.to} className="mob-link">{l.label}</Link>
        ))}
        <Link to="/login" className="mob-link accent">Sign In</Link>
      </div>
    </header>
  );
}

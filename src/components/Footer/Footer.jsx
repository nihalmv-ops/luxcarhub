import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook, FiYoutube } from 'react-icons/fi';
import { FOOTER_LINKS, SOCIAL_LINKS } from '../../data/siteContent';
import './Footer.css';

const LINKS = FOOTER_LINKS;

// Maps the icon key stored in siteContent.js's SOCIAL_LINKS to an actual
// react-icons component (icons can't be serialized into plain data).
const SOCIAL_ICON_MAP = {
  instagram: <FiInstagram />,
  twitter: <FiTwitter />,
  facebook: <FiFacebook />,
  youtube: <FiYoutube />,
};
const SOCIALS = SOCIAL_LINKS.map((s) => ({ ...s, icon: SOCIAL_ICON_MAP[s.icon] }));

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* Brand col */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">◆ CarHub</Link>
          <p className="footer-tagline">
            The premium marketplace for finding your perfect vehicle — new, used, or electric.
          </p>
          <div className="socials">
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href} className="social-btn" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link cols */}
        {Object.entries(LINKS).map(([heading, items]) => (
          <div key={heading} className="footer-col">
            <h3 className="footer-heading">{heading}</h3>
            <ul className="footer-list">
              {items.map(item => (
                <li key={item}>
                  <Link to="/cars" className="footer-link">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copy">© {new Date().getFullYear()} CarHub. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#terms">Terms of Service</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#cookies">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

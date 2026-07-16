// ─────────────────────────────────────────────────────────────
// CarHub static site content — single source of truth for copy
// and link lists that were previously hardcoded inside
// Home.jsx, Navbar.jsx, and Footer.jsx.
//
// Icons are kept out of this file (icon components can't live in
// plain data) — each entry has an `icon` key string that the
// component maps to a react-icons component. See Home.jsx's
// WHY_ICON_MAP for the mapping.
// ─────────────────────────────────────────────────────────────

export const STATS = [
  { value: '12,000+', label: 'Cars Listed' },
  { value: '98%', label: 'Happy Customers' },
  { value: '50+', label: 'Premium Brands' },
  { value: '24/7', label: 'Support' },
];

export const WHY_US = [
  { icon: 'shield', title: 'Verified Listings', desc: 'Every car passes a 150-point inspection before listing.' },
  { icon: 'award', title: 'Premium Selection', desc: "Curated inventory from the world's top manufacturers." },
  { icon: 'trending', title: 'Best Price Guarantee', desc: "Find it cheaper? We'll match and beat any price." },
  { icon: 'map', title: 'Nationwide Delivery', desc: 'Doorstep delivery available across all 50 states.' },
];

export const QUICK_SEARCH_TAGS = ['BMW M4', 'Tesla Model S', 'Porsche 911', 'AMG GT'];

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Cars', to: '/cars' },
  { label: 'Deals', to: '/cars?filter=deals' },
  { label: 'About', to: '/about' },
];

export const FOOTER_LINKS = {
  Explore: ['All Cars', 'New Arrivals', 'Hot Deals', 'Electric Vehicles', 'Luxury'],
  Company: ['About Us', 'Careers', 'Press', 'Blog', 'Contact'],
  Support: ['FAQ', 'Shipping', 'Returns', 'Warranty', 'Privacy Policy'],
};

// icon keys mapped to react-icons components in Footer.jsx's SOCIAL_ICON_MAP
export const SOCIAL_LINKS = [
  { icon: 'instagram', href: '#', label: 'Instagram' },
  { icon: 'twitter', href: '#', label: 'Twitter' },
  { icon: 'facebook', href: '#', label: 'Facebook' },
  { icon: 'youtube', href: '#', label: 'YouTube' },
];

import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Cars from './pages/Cars/Cars';
import CarDetail from './pages/CarDetail/CarDetail';
import Cart from './pages/Cart/Cart';
import Wishlist from './pages/Wishlist/Wishlist';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';

// ── Global Context ──────────────────────────────────────
export const AppContext = createContext();
export const useApp = () => useContext(AppContext);

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (car) => {
    setCart(prev => prev.find(i => i._id === car._id) ? prev : [...prev, { ...car, qty: 1 }]);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i._id !== id));

  const toggleWishlist = (car) => {
    setWishlist(prev =>
      prev.find(i => i._id === car._id)
        ? prev.filter(i => i._id !== car._id)
        : [...prev, car]
    );
  };

  const isWishlisted = (id) => wishlist.some(i => i._id === id);

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, wishlist, toggleWishlist, isWishlisted, user, setUser }}>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0F1420',
              color: '#F0F4FF',
              border: '1px solid rgba(255,255,255,0.08)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
          }}
        />
        <Navbar />
        <main>
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/cars"      element={<Cars />} />
            <Route path="/cars/:id"  element={<CarDetail />} />
            <Route path="/cart"      element={<Cart />} />
            <Route path="/wishlist"  element={<Wishlist />} />
            <Route path="/login"     element={<Login />} />
            <Route path="/register"  element={<Register />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </AppContext.Provider>
  );
}

export default App;

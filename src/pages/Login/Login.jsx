import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../App';
import { FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Auth.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // TODO: replace with real API call → axios.post('/api/auth/login', form)
    await new Promise(r => setTimeout(r, 1000));
    setUser({ name: 'John Doe', email: form.email });
    toast.success('Welcome back!');
    navigate('/');
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">◆ CarHub</Link>
        <h1 className="auth-title">Sign In</h1>
        <p className="auth-sub">Welcome back. Enter your credentials to continue.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Email address</label>
            <div className="field-wrap">
              <FiMail className="field-icon" />
              <input
                type="email" name="email" required
                placeholder="you@example.com"
                value={form.email} onChange={handleChange}
              />
            </div>
          </div>

          <div className="field">
            <label>Password</label>
            <div className="field-wrap">
              <FiLock className="field-icon" />
              <input
                type={showPw ? 'text' : 'password'}
                name="password" required
                placeholder="••••••••"
                value={form.password} onChange={handleChange}
              />
              <button type="button" className="pw-toggle" onClick={() => setShowPw(s => !s)}>
                {showPw ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="auth-row">
            <label className="remember">
              <input type="checkbox" /> Remember me
            </label>
            <a href="#forgot" className="forgot">Forgot password?</a>
          </div>

          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading ? 'Signing in...' : (<>Sign In <FiArrowRight /></>)}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>

      {/* Decorative side */}
      <div className="auth-side">
        <div className="auth-side-content">
          <h2>Drive Your Dream</h2>
          <p>Thousands of premium vehicles waiting for you.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80" alt="Car" className="auth-side-img" />
      </div>
    </div>
  );
}

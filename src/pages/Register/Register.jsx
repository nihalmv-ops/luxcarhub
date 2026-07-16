import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../App';
import { FiMail, FiLock, FiUser, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import '../Login/Auth.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    // TODO: replace with real API call → axios.post('/api/auth/register', form)
    await new Promise(r => setTimeout(r, 1000));
    setUser({ name: form.name, email: form.email });
    toast.success('Account created! Welcome to CarHub 🎉');
    navigate('/');
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">◆ CarHub</Link>
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-sub">Join thousands of car enthusiasts on CarHub.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Full Name</label>
            <div className="field-wrap">
              <FiUser className="field-icon" />
              <input type="text" name="name" required placeholder="John Doe" value={form.name} onChange={handleChange} />
            </div>
          </div>
          <div className="field">
            <label>Email Address</label>
            <div className="field-wrap">
              <FiMail className="field-icon" />
              <input type="email" name="email" required placeholder="you@example.com" value={form.email} onChange={handleChange} />
            </div>
          </div>
          <div className="field">
            <label>Password</label>
            <div className="field-wrap">
              <FiLock className="field-icon" />
              <input type={showPw?'text':'password'} name="password" required placeholder="Min 8 characters" value={form.password} onChange={handleChange} />
              <button type="button" className="pw-toggle" onClick={() => setShowPw(s=>!s)}>
                {showPw ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>
          <div className="field">
            <label>Confirm Password</label>
            <div className="field-wrap">
              <FiLock className="field-icon" />
              <input type={showPw?'text':'password'} name="confirm" required placeholder="Repeat password" value={form.confirm} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading ? 'Creating Account...' : (<>Create Account <FiArrowRight /></>)}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>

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

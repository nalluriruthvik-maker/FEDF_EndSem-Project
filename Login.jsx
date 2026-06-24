// GlobeTrek AI Login Page Component
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';
import './Auth.css';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // If already logged in, redirect immediately to profile
  useEffect(() => {
    if (user) {
      navigate('/profile');
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Empty fields check
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const res = login(email, password);
    if (res.success) {
      setSuccess("Login successful! Redirecting...");
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
    } else {
      setError(res.message || "Invalid credentials.");
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card glass-panel animate-fade-in">
        
        {/* App Logo */}
        <div className="auth-logo-header">
          <span className="auth-logo-emoji">🌍</span>
          <h2 className="auth-title">GlobeTrek <span className="text-primary">AI</span></h2>
          <p className="auth-subtitle">Sign in to your intelligent travel companion</p>
        </div>

        {/* Validation messages */}
        {error && <div className="auth-alert auth-alert-danger">{error}</div>}
        {success && <div className="auth-alert auth-alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          
          <div className="form-group">
            <label className="form-label" htmlFor="email-input">Email Address</label>
            <div className="input-with-icon">
              <FaEnvelope className="input-icon" />
              <input
                id="email-input"
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password-input">Password</label>
            <div className="input-with-icon">
              <FaLock className="input-icon" />
              <input
                id="password-input"
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary auth-submit-btn">
            <FaSignInAlt /> Log In
          </button>
        </form>

        <div className="auth-footer-link">
          <span>Don't have an account? </span>
          <Link to="/signup" className="text-primary hover-underline">Sign Up</Link>
        </div>

      </div>
    </div>
  );
}

// GlobeTrek AI Navbar Component
import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaCompass, FaHeart, FaListUl, FaInfoCircle, FaBars, FaTimes, FaUserAlt, FaSignOutAlt } from 'react-icons/fa';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <span className="logo-emoji">🌍</span>
          <span className="logo-text">GlobeTrek <span className="text-primary">AI</span></span>
        </Link>

        {/* Hamburger Menu Icon */}
        <div className="menu-icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Navigation Links */}
        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <NavLink 
              to="/" 
              className={({ isActive }) => `nav-links ${isActive ? 'active-link' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
              end
            >
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/explore" 
              className={({ isActive }) => `nav-links ${isActive ? 'active-link' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <FaCompass className="nav-icon" /> Explore
            </NavLink>
          </li>
          
          {user ? (
            <>
              <li className="nav-item">
                <NavLink 
                  to="/favorites" 
                  className={({ isActive }) => `nav-links ${isActive ? 'active-link' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaHeart className="nav-icon text-danger" /> Favorites
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/bucket-list" 
                  className={({ isActive }) => `nav-links ${isActive ? 'active-link' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaListUl className="nav-icon text-secondary" /> Bucket List
                </NavLink>
              </li>
            </>
          ) : null}

          <li className="nav-item">
            <NavLink 
              to="/about" 
              className={({ isActive }) => `nav-links ${isActive ? 'active-link' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <FaInfoCircle className="nav-icon" /> About
            </NavLink>
          </li>

          {/* Authentication Section */}
          {user ? (
            <li className="nav-item profile-nav-item">
              <div className="profile-dropdown-container">
                <Link to="/profile" className="profile-btn" onClick={() => setMobileMenuOpen(false)}>
                  <img src={user.avatar} alt={user.name} className="nav-avatar" />
                  <span className="nav-username">{user.name.split(' ')[0]}</span>
                </Link>
                <button className="nav-logout-btn" onClick={handleLogout} title="Logout">
                  <FaSignOutAlt />
                </button>
              </div>
            </li>
          ) : (
            <li className="nav-item auth-btn-item">
              <Link to="/login" className="btn-primary nav-login-btn" onClick={() => setMobileMenuOpen(false)}>
                <FaUserAlt /> Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

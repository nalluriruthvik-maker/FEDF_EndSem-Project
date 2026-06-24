// GlobeTrek AI Footer Component
import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaFacebookF, FaGithub, FaGlobe } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer glass-panel">
      <div className="footer-container">
        
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="logo-emoji">🌍</span> GlobeTrek <span className="text-primary">AI</span>
          </Link>
          <p className="footer-description">
            Your premium AI-powered intelligent travel companion. Search any country, discover stunning tourist destinations, plan budgets, and track your bucket lists seamlessly.
          </p>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="Instagram">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="Twitter">
              <FaTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="GitHub">
              <FaGithub />
            </a>
          </div>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/explore">Explore</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/profile">My Dashboard</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Travel Categories</h4>
          <ul className="footer-links">
            <li><Link to="/explore?category=Beaches">Beaches</Link></li>
            <li><Link to="/explore?category=Mountains">Mountains</Link></li>
            <li><Link to="/explore?category=Historical Places">Historical Places</Link></li>
            <li><Link to="/explore?category=Adventure">Adventure Trips</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">API & Sources</h4>
          <ul className="footer-links">
            <li><a href="https://restcountries.com" target="_blank" rel="noopener noreferrer">REST Countries</a></li>
            <li><a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">Open-Meteo Weather</a></li>
            <li><a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash Photos</a></li>
            <li><a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">Google Maps</a></li>
          </ul>
        </div>

      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} GlobeTrek AI. Developed for college project presentation. All rights reserved.</p>
        <p className="footer-credits">Made with ❤️ using React & Vanilla CSS</p>
      </div>
    </footer>
  );
}

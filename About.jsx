// GlobeTrek AI About Page Component
import React from 'react';
import { FaGlobeAmericas, FaCloudSun, FaMapMarkedAlt, FaLock, FaGithub, FaReact, FaCode } from 'react-icons/fa';
import './About.css';

export default function About() {
  return (
    <div className="section-container about-page-wrapper animate-fade-in">
      
      {/* Title */}
      <div className="about-header text-center">
        <h2 className="section-title">About <span>GlobeTrek AI</span></h2>
        <p className="section-subtitle">A premium college project demonstration of a modern intelligent travel assistant</p>
      </div>

      {/* Intro Grid */}
      <div className="about-intro-grid glass-panel">
        <div className="intro-text-column">
          <h3>Our Mission</h3>
          <p>
            GlobeTrek AI was developed to empower travel enthusiasts with seamless destination intelligence. By merging public geographical data, real-time weather forecasts, and custom travel planning features, we provide a unified hub for planning your next trip.
          </p>
          <p>
            This application is constructed with a modern frontend architecture using React, utilizing Local Storage to enable user accounts, bookmarks, search histories, and custom themes with zero backend latency.
          </p>
        </div>
        <div className="intro-visual-column">
          <div className="visual-logo-circle">
            <span className="logo-emoji">🌍</span>
          </div>
          <h4>GlobeTrek AI v1.0</h4>
          <span>College Project Showcase</span>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="about-features-container">
        <h3 className="section-subtitle-sub">Core Integrated Features</h3>
        
        <div className="about-features-grid">
          
          <div className="about-feature-card glass-panel">
            <FaGlobeAmericas className="feat-icon text-primary" />
            <h4>REST Countries API</h4>
            <p>Queries metadata for 240+ countries (capitals, population, currencies, regions, area, and official languages) with offline caching wrappers.</p>
          </div>

          <div className="about-feature-card glass-panel">
            <FaCloudSun className="feat-icon text-secondary" />
            <h4>Open-Meteo Weather</h4>
            <p>Fetches live weather reports (temperature, windspeed, humidity, and forecast conditions) for any country or attraction coordinates.</p>
          </div>

          <div className="about-feature-card glass-panel">
            <FaMapMarkedAlt className="feat-icon text-primary" />
            <h4>Google Maps Iframe</h4>
            <p>Generates high-resolution interactive map frames for searched locations using coordinate points and dark-theme color filters.</p>
          </div>

          <div className="about-feature-card glass-panel">
            <FaLock className="feat-icon text-secondary" />
            <h4>Local Sessions Auth</h4>
            <p>A secure frontend-only login and registration model using React Context and browser Local Storage to maintain user profiles.</p>
          </div>

        </div>
      </div>

      {/* Tech Stack Cards */}
      <div className="about-tech-stack">
        <h3>Technology Stack</h3>
        <div className="tech-logos-grid">
          <div className="tech-badge glass-panel">
            <FaReact className="react-icon-spin text-secondary" />
            <span>React 19</span>
          </div>
          <div className="tech-badge glass-panel">
            <FaCode className="text-primary" />
            <span>Vite Bundler</span>
          </div>
          <div className="tech-badge glass-panel">
            <FaGlobe className="text-secondary" />
            <span>REST API</span>
          </div>
          <div className="tech-badge glass-panel">
            <FaCode className="text-primary" />
            <span>Vanilla CSS</span>
          </div>
        </div>
      </div>

    </div>
  );
}

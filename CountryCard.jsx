// GlobeTrek AI CountryCard Component
import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaUsers, FaArrowRight } from 'react-icons/fa';
import './CountryCard.css';

export default function CountryCard({ country }) {
  const { name, code, flag, capital, population, region } = country;

  // Format population nicely
  const formatPopulation = (num) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <div className="country-card glass-panel glass-panel-hover animate-fade-in">
      <div className="flag-container">
        <img src={flag} alt={`${name} flag`} className="country-card-flag" loading="lazy" />
        <span className="country-region-badge">{region}</span>
      </div>

      <div className="country-card-body">
        <h3 className="country-card-title">{name}</h3>
        
        <div className="country-card-details">
          <div className="detail-item">
            <FaMapMarkerAlt className="detail-icon text-primary" />
            <span>Capital: <strong>{capital || 'N/A'}</strong></span>
          </div>
          <div className="detail-item">
            <FaUsers className="detail-icon text-secondary" />
            <span>Population: <strong>{formatPopulation(population)}</strong></span>
          </div>
        </div>

        <Link to={`/country/${code}`} className="btn-secondary country-card-btn">
          Explore Details <FaArrowRight className="btn-arrow" />
        </Link>
      </div>
    </div>
  );
}

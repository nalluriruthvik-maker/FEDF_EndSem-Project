// GlobeTrek AI AttractionCard Component
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaStar, FaHeart } from 'react-icons/fa';
import { useTravel } from '../context/TravelContext';
import './AttractionCard.css';

export default function AttractionCard({ attraction, countryCode = "", countryName = "" }) {
  const { id, name, category, description, location, rating, image } = attraction;
  const { favAttractions, toggleFavAttraction } = useTravel();
  const navigate = useNavigate();

  const isFavorited = favAttractions.some(a => a.id === id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavAttraction({
      id,
      name,
      category,
      description,
      location,
      rating,
      image,
      countryCode,
      countryName
    });
  };

  const handleCardClick = () => {
    navigate(`/attraction/${id}?code=${countryCode}&cname=${encodeURIComponent(countryName)}`);
  };

  return (
    <div className="attraction-card glass-panel glass-panel-hover animate-fade-in" onClick={handleCardClick}>
      <div className="attraction-img-container">
        <img src={image} alt={name} className="attraction-img" loading="lazy" />
        <span className="attraction-cat-badge">{category}</span>
        
        {/* Favorite Floating Toggle Button */}
        <button 
          className={`attraction-fav-toggle ${isFavorited ? 'is-fav' : ''}`} 
          onClick={handleFavoriteClick}
          title={isFavorited ? "Remove from Favorites" : "Add to Favorites"}
        >
          <FaHeart />
        </button>
      </div>

      <div className="attraction-body">
        <div className="attraction-header">
          <h3 className="attraction-name">{name}</h3>
          <div className="attraction-rating">
            <FaStar className="star-icon" />
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="attraction-loc">
          <FaMapMarkerAlt className="loc-icon" />
          <span>{location}</span>
        </div>

        <p className="attraction-desc">{description}</p>
        
        <div className="attraction-footer">
          <button className="btn-secondary attraction-view-btn" onClick={(e) => { e.stopPropagation(); handleCardClick(); }}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

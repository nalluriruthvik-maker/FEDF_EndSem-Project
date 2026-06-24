// GlobeTrek AI AttractionDetails Page Component
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { getAttractionDetails } from '../services/dataService';
import { weatherService } from '../services/weatherService';
import { useTravel } from '../context/TravelContext';
import { useAuth } from '../context/AuthContext';
import WeatherWidget from '../components/WeatherWidget';
import { FaHeart, FaChevronLeft, FaCoins, FaCalendarAlt, FaRoute, FaStar, FaTags } from 'react-icons/fa';
import './AttractionDetails.css';

export default function AttractionDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const countryCode = searchParams.get('code') || '';
  const countryName = searchParams.get('cname') || 'Explore';

  const { favAttractions, toggleFavAttraction } = useTravel();

  // States
  const [attraction, setAttraction] = useState(null);
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [activeGalleryImg, setActiveGalleryImg] = useState('');

  // Fetch attraction details and weather on mount
  useEffect(() => {
    const details = getAttractionDetails(id, countryCode, countryName);
    
    if (!details) {
      setAttraction(null);
      setWeatherLoading(false);
      return;
    }

    setAttraction(details);
    setActiveGalleryImg(details.image);

    // Fetch live weather for coordinates
    async function loadWeather() {
      try {
        const coords = details.coordinates || { lat: 20, lng: 20 };
        const weatherData = await weatherService.getWeather(coords.lat, coords.lng);
        setWeather(weatherData);
      } catch (err) {
        console.error("Failed to load weather for attraction", err);
      } finally {
        setWeatherLoading(false);
      }
    }
    loadWeather();
  }, [id, countryCode, countryName]);

  if (!attraction) {
    return (
      <div className="section-container text-center error-page animate-fade-in">
        <h2 className="text-danger">Attraction Not Found</h2>
        <p className="text-muted">The destination attraction you are looking for does not exist in our index.</p>
        <button className="btn-primary" onClick={() => navigate('/explore')}>Go to Explore</button>
      </div>
    );
  }

  const isFavorited = favAttractions.some(a => a.id === attraction.id);

  const handleFavoriteToggle = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    toggleFavAttraction({
      ...attraction,
      countryCode,
      countryName
    });
  };

  return (
    <div className="attraction-details-page animate-fade-in">
      
      {/* Back navigation button */}
      <div className="attraction-nav-bar">
        <button className="btn-secondary back-btn" onClick={() => navigate(-1)}>
          <FaChevronLeft /> Back
        </button>
        {countryCode && (
          <span className="attraction-breadcrum">
            Explore / <span className="text-secondary" style={{cursor:'pointer'}} onClick={() => navigate(`/country/${countryCode}`)}>{countryName}</span> / {attraction.name}
          </span>
        )}
      </div>

      {/* Hero Banners */}
      <div className="attraction-hero" style={{ backgroundImage: `url(${attraction.image})` }}>
        <div className="hero-bg-overlay"></div>
        <div className="attraction-hero-content">
          <span className="attr-cat-tag"><FaTags /> {attraction.category}</span>
          <h1 className="attraction-hero-name">{attraction.name}</h1>
          <p className="attraction-hero-loc">{attraction.location}</p>
          
          <div className="attraction-meta-row">
            <div className="feat-rating">
              <FaStar className="star-icon" />
              <span>{attraction.rating.toFixed(1)} / 5.0 Rating</span>
            </div>
            <button 
              className={`btn-secondary action-fav-btn ${isFavorited ? 'is-fav' : ''}`}
              onClick={handleFavoriteToggle}
            >
              <FaHeart className="action-icon" /> {isFavorited ? "Saved Favorite" : "Save Favorite"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Info Columns */}
      <div className="section-container attraction-main-grid">
        
        {/* LEFT COLUMN: About, Gallery and Maps */}
        <div className="attr-left-col">
          
          {/* About description */}
          <div className="about-attraction-panel glass-panel">
            <h3>About {attraction.name}</h3>
            <p className="attr-intro-text">{attraction.description}</p>
            <p className="attr-detailed-text">{attraction.longDescription}</p>
          </div>

          {/* Photo Gallery Grid */}
          {attraction.gallery && attraction.gallery.length > 0 && (
            <div className="attraction-gallery-panel glass-panel">
              <h3>Photo Gallery</h3>
              <div className="gallery-viewer">
                <img src={activeGalleryImg} alt={attraction.name} className="active-gallery-image" />
              </div>
              <div className="gallery-thumbnails">
                {attraction.gallery.map((img, idx) => (
                  <div 
                    key={idx} 
                    className={`gallery-thumb-item ${activeGalleryImg === img ? 'active' : ''}`}
                    onClick={() => setActiveGalleryImg(img)}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Weather highlights, budget, best time */}
        <div className="attr-right-col">
          
          {/* Weather Highlights */}
          <WeatherWidget 
            weatherData={weather} 
            placeName={attraction.name} 
          />

          {/* Logistics Panel (Budget & Best Time) */}
          <div className="logistics-panel glass-panel">
            <h3>Travel Planning Facts</h3>
            
            <div className="logistics-row">
              <div className="logistic-icon-box budget-icon">
                <FaCoins />
              </div>
              <div className="logistic-info">
                <span>Estimated Travel Budget</span>
                <strong>{attraction.budget || "$60 - $120 per day"}</strong>
              </div>
            </div>

            <div className="logistics-row">
              <div className="logistic-icon-box calendar-icon">
                <FaCalendarAlt />
              </div>
              <div className="logistic-info">
                <span>Best Time to Visit</span>
                <strong>{attraction.bestTime || "Spring & Autumn"}</strong>
              </div>
            </div>

          </div>

          {/* Nearby sights */}
          {attraction.nearby && attraction.nearby.length > 0 && (
            <div className="nearby-sights-panel glass-panel">
              <h3>Nearby Sightseeing</h3>
              <ul className="nearby-sights-list">
                {attraction.nearby.map((place, idx) => (
                  <li key={idx} className="nearby-sight-item">
                    <FaRoute className="route-icon text-secondary" />
                    <span>{place}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

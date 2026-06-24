// GlobeTrek AI Favorites Page Component
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTravel } from '../context/TravelContext';
import CountryCard from '../components/CountryCard';
import AttractionCard from '../components/AttractionCard';
import { FaHeart, FaGlobe, FaCompass, FaLock } from 'react-icons/fa';
import './Favorites.css';

export default function Favorites() {
  const { user } = useAuth();
  const { favCountries, favAttractions } = useTravel();
  const navigate = useNavigate();
  const [tab, setTab] = useState('countries'); // countries, attractions

  // Protect page: redirect to login if no session is active
  if (!user) {
    React.useEffect(() => {
      navigate('/login');
    }, [navigate]);
    
    return (
      <div className="section-container text-center access-denied animate-fade-in">
        <FaLock className="lock-icon" />
        <h2>Authentication Required</h2>
        <p className="text-muted">You must be logged in to view and edit your saved travel favorites.</p>
        <button className="btn-primary" onClick={() => navigate('/login')}>Login Now</button>
      </div>
    );
  }

  return (
    <div className="section-container favorites-page-container animate-fade-in">
      
      <div className="favorites-header text-center">
        <span className="fav-title-badge"><FaHeart /> My Bookmarks</span>
        <h2 className="section-title">Saved <span>Favorites</span></h2>
        <p className="section-subtitle">Manage your hand-picked countries and tourist attractions</p>

        {/* Tab Selection */}
        <div className="fav-tabs glass-panel">
          <button 
            className={`fav-tab-btn ${tab === 'countries' ? 'active' : ''}`}
            onClick={() => setTab('countries')}
          >
            <FaGlobe /> Countries ({favCountries.length})
          </button>
          <button 
            className={`fav-tab-btn ${tab === 'attractions' ? 'active' : ''}`}
            onClick={() => setTab('attractions')}
          >
            <FaCompass /> Attractions ({favAttractions.length})
          </button>
        </div>
      </div>

      {/* Grid Collections */}
      <div className="favorites-content-grid">
        {tab === 'countries' ? (
          favCountries.length === 0 ? (
            <div className="empty-fav-state glass-panel text-center">
              <FaGlobe className="empty-fav-icon text-secondary" />
              <h3>No Countries Saved</h3>
              <p className="text-muted">Start exploring the globe and save countries to view them in your shortcuts list.</p>
              <button className="btn-primary" onClick={() => navigate('/explore')}>Explore Countries</button>
            </div>
          ) : (
            <div className="fav-cards-grid">
              {favCountries.map(country => (
                <CountryCard key={country.code} country={country} />
              ))}
            </div>
          )
        ) : (
          favAttractions.length === 0 ? (
            <div className="empty-fav-state glass-panel text-center">
              <FaCompass className="empty-fav-icon text-primary" />
              <h3>No Attractions Saved</h3>
              <p className="text-muted">Browse tourist spots, beaches, mountains and click the bookmark heart to save them.</p>
              <button className="btn-primary" onClick={() => navigate('/explore?category=All')}>Explore Sights</button>
            </div>
          ) : (
            <div className="fav-cards-grid">
              {favAttractions.map(attr => (
                <AttractionCard 
                  key={attr.id} 
                  attraction={attr} 
                  countryCode={attr.countryCode} 
                  countryName={attr.countryName} 
                />
              ))}
            </div>
          )
        )}
      </div>

    </div>
  );
}

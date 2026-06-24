// GlobeTrek AI CountryDetails Page Component
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { countryService } from '../services/countryService';
import { weatherService } from '../services/weatherService';
import { generateAttractions } from '../services/dataService';
import { useTravel } from '../context/TravelContext';
import { useAuth } from '../context/AuthContext';
import WeatherWidget from '../components/WeatherWidget';
import AttractionCard from '../components/AttractionCard';
import { FaHeart, FaListUl, FaGlobeAmericas, FaCity, FaUsers, FaCoins, FaLanguage, FaGlobe, FaCompass, FaExternalLinkAlt, FaMapMarkedAlt } from 'react-icons/fa';
import './CountryDetails.css';

// Region to image mapper to ensure stunning banners
const REGION_BANNERS = {
  Asia: "https://images.unsplash.com/photo-1535262412227-85541e910204?auto=format&fit=crop&w=1200&q=80",
  Europe: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=1200&q=80",
  Americas: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
  Africa: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
  Oceania: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
  Global: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
};

export default function CountryDetails() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const { 
    favCountries, 
    toggleFavCountry, 
    addToBucketList, 
    bucketList, 
    incrementViewedCount,
    addRecentSearch 
  } = useTravel();

  // Loading States
  const [country, setCountry] = useState(null);
  const [weather, setWeather] = useState(null);
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCountryDetails() {
      setLoading(true);
      setError('');
      try {
        // Fetch country details from REST countries API Client
        const details = await countryService.getCountryByCode(code);
        if (!details) {
          setError(`Country details for ${code} could not be loaded.`);
          setLoading(false);
          return;
        }

        setCountry(details);
        
        // Save to search history list and increment profile stats
        incrementViewedCount();
        addRecentSearch(details.name, details.code);

        // Fetch weather highlights
        const [lat, lon] = details.latlng;
        const weatherDetails = await weatherService.getWeather(lat, lon);
        setWeather(weatherDetails);

        // Fetch or generate attractions
        const attractionsList = generateAttractions(details.code, details.name, details.latlng, details.region);
        setAttractions(attractionsList);

      } catch (err) {
        console.error("Error loading country details page", err);
        setError("Unable to retrieve details. Please check your network connection.");
      } finally {
        setLoading(false);
      }
    }
    loadCountryDetails();
  }, [code]);

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Retrieving country metadata & real-time weather...</p>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="section-container text-center error-page animate-fade-in">
        <h2 className="text-danger">Oops! Something went wrong</h2>
        <p className="text-muted">{error || "Country code is invalid."}</p>
        <button className="btn-primary" onClick={() => navigate('/explore')}>Back to Explore</button>
      </div>
    );
  }

  const isFavorited = favCountries.some(c => c.code === country.code);
  const inBucketList = bucketList.some(item => item.countryCode === country.code);

  const handleFavoriteToggle = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    toggleFavCountry(country);
  };

  const handleBucketListToggle = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!inBucketList) {
      addToBucketList(country.name, country.name, country.code);
    }
  };

  // Get matching banner background
  const bannerImg = REGION_BANNERS[country.region] || REGION_BANNERS.Global;

  // Format numbers (e.g. population, area)
  const formatNum = (val) => new Intl.NumberFormat().format(val);

  return (
    <div className="country-details-page animate-fade-in">
      
      {/* 1. HERO BANNERS */}
      <div className="country-hero" style={{ backgroundImage: `url(${bannerImg})` }}>
        <div className="hero-bg-overlay"></div>
        <div className="country-hero-content">
          <div className="country-flag-badge">
            <img src={country.flag} alt={`${country.name} flag`} />
          </div>
          <h1 className="country-hero-name">{country.name}</h1>
          <p className="country-hero-official text-muted">{country.officialName}</p>

          <div className="country-actions-group">
            <button 
              className={`btn-secondary action-fav-btn ${isFavorited ? 'is-fav' : ''}`}
              onClick={handleFavoriteToggle}
            >
              <FaHeart className="action-icon" /> {isFavorited ? "Saved Favorite" : "Save Favorite"}
            </button>
            
            <button 
              className={`btn-secondary action-bucket-btn ${inBucketList ? 'in-bucket' : ''}`}
              onClick={handleBucketListToggle}
              disabled={inBucketList}
            >
              <FaListUl className="action-icon" /> {inBucketList ? "In Bucket List" : "Add Bucket List"}
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN LAYOUT GRID */}
      <div className="section-container country-info-grid">
        
        {/* LEFT COLUMN: Fast Facts & Map */}
        <div className="info-left-col">
          
          {/* Country Overview Card */}
          <div className="overview-card glass-panel">
            <h3>Country Overview</h3>
            <div className="facts-grid">
              
              <div className="fact-item">
                <FaCity className="fact-icon text-primary" />
                <div className="fact-info">
                  <span className="fact-lbl">Capital City</span>
                  <span className="fact-val">{country.capital}</span>
                </div>
              </div>

              <div className="fact-item">
                <FaUsers className="fact-icon text-secondary" />
                <div className="fact-info">
                  <span className="fact-lbl">Population</span>
                  <span className="fact-val">{formatNum(country.population)}</span>
                </div>
              </div>

              <div className="fact-item">
                <FaCoins className="fact-icon text-primary" />
                <div className="fact-info">
                  <span className="fact-lbl">Currency</span>
                  <span className="fact-val">{country.currency}</span>
                </div>
              </div>

              <div className="fact-item">
                <FaLanguage className="fact-icon text-secondary" />
                <div className="fact-info">
                  <span className="fact-lbl">Languages</span>
                  <span className="fact-val">{country.languages}</span>
                </div>
              </div>

              <div className="fact-item">
                <FaGlobeAmericas className="fact-icon text-primary" />
                <div className="fact-info">
                  <span className="fact-lbl">Region</span>
                  <span className="fact-val">{country.region} ({country.subregion})</span>
                </div>
              </div>

              <div className="fact-item">
                <FaGlobe className="fact-icon text-secondary" />
                <div className="fact-info">
                  <span className="fact-lbl">Total Area</span>
                  <span className="fact-val">{formatNum(country.area)} km²</span>
                </div>
              </div>

            </div>

            <div className="timezone-block text-muted">
              <span>Primary Timezones: <strong>{country.timezones}</strong></span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Real-time Weather & Attractions */}
        <div className="info-right-col">
          
          {/* Weather Widget */}
          <WeatherWidget 
            weatherData={weather} 
            placeName={country.name} 
          />

          {/* Country Description */}
          <div className="country-desc-panel glass-panel">
            <h3>About {country.name}</h3>
            <p>
              {country.name} is a majestic country situated in the {country.subregion} subregion of {country.region}. With a population of {formatNum(country.population)} citizens spread across {formatNum(country.area)} square kilometers, it features rich cultural backgrounds, native speaking communities ({country.languages}), and is historically anchored by its capital city, {country.capital}.
            </p>
            <p>
              Travelers visiting {country.name} can expect a gorgeous environment, operating under the {country.currency} currency. Explore its primary cities and experience local foods, unique customs, and scenic landmarks.
            </p>
          </div>

        </div>

      </div>

      {/* 3. ATTRACTIONS SECTION */}
      <section className="section-container attractions-list-section">
        <h2 className="section-title">Top <span>Tourist Attractions</span></h2>
        <p className="section-subtitle">Recommended landmarks and sights to explore in {country.name}</p>

        <div className="country-attractions-grid">
          {attractions.map(attr => (
            <AttractionCard 
              key={attr.id} 
              attraction={attr} 
              countryCode={country.code} 
              countryName={country.name} 
            />
          ))}
        </div>
      </section>

    </div>
  );
}

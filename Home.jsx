// GlobeTrek AI Home Page Component
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { countryService } from '../services/countryService';
import { weatherService } from '../services/weatherService';
import { POPULAR_COUNTRIES_LIST, getAllCuratedAttractions } from '../services/dataService';
import { FaSearch, FaArrowRight, FaUmbrellaBeach, FaMountain, FaHistory, FaMapMarkedAlt, FaPlaneDeparture, FaStar, FaGlobeAmericas, FaUsers, FaPassport } from 'react-icons/fa';
import './Home.jsx.css';

export default function Home() {
  const navigate = useNavigate();
  const [countries, setCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef(null);

  // Weather Highlight States
  const [weatherHighlights, setWeatherHighlights] = useState([]);
  const [weatherLoading, setWeatherLoading] = useState(true);

  // Load all countries list on mount for autocomplete suggestions
  useEffect(() => {
    async function loadCountries() {
      const list = await countryService.getAllCountries();
      setCountries(list);
    }
    loadCountries();
  }, []);

  // Fetch weather highlights on mount for Paris, Tokyo, Delhi, Rio
  useEffect(() => {
    async function fetchHighlights() {
      try {
        const spots = [
          { name: 'Tokyo', lat: 35.6762, lon: 139.6503, country: 'Japan' },
          { name: 'Paris', lat: 48.8566, lon: 2.3522, country: 'France' },
          { name: 'New Delhi', lat: 28.6139, lon: 77.2090, country: 'India' },
          { name: 'Rio de Janeiro', lat: -22.9068, lon: -43.1729, country: 'Brazil' }
        ];

        const results = await Promise.all(
          spots.map(async (spot) => {
            const weather = await weatherService.getWeather(spot.lat, spot.lon);
            return {
              ...spot,
              temp: weather.temperature,
              cond: weather.condition,
              emoji: weather.icon
            };
          })
        );
        setWeatherHighlights(results);
      } catch (err) {
        console.error("Error loading weather highlights", err);
      } finally {
        setWeatherLoading(false);
      }
    }
    fetchHighlights();
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter suggestions as search query changes
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length > 1) {
      const filtered = countries.filter(c =>
        c.name.common.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 4); // show up to 4 real suggestions
      
      // Append a custom dynamic suggestion so they can search anything!
      const customSuggestion = {
        cca3: `DYNAMIC_${query.trim().replace(/\s+/g, '_').toUpperCase()}`,
        name: { common: `Explore "${query.trim()}"` },
        flags: { png: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(query.trim())}` },
        capital: ["AI Guide Generator"],
        isDynamic: true
      };
      
      setSuggestions([...filtered, customSuggestion]);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (country) => {
    const displayName = country.isDynamic 
      ? country.name.common.replace(/^Explore "/, '').replace(/"$/, '')
      : country.name.common;
    setSearchQuery(displayName);
    setShowSuggestions(false);
    navigate(`/country/${country.cca3}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Try finding exact or closest match
    const match = countries.find(c =>
      c.name.common.toLowerCase() === searchQuery.trim().toLowerCase()
    );

    if (match) {
      navigate(`/country/${match.cca3}`);
    } else if (suggestions.length > 0 && !suggestions[0].isDynamic) {
      // Fallback to first suggestion
      navigate(`/country/${suggestions[0].cca3}`);
    } else {
      // Otherwise navigate directly to dynamic page!
      const dynamicCode = `DYNAMIC_${searchQuery.trim().replace(/\s+/g, '_').toUpperCase()}`;
      navigate(`/country/${dynamicCode}`);
    }
  };

  // Get curated highlights list for home
  const homeAttractions = getAllCuratedAttractions().slice(0, 3);

  return (
    <div className="home-page">
      
      {/* 1. HERO SECTION */}
      <header className="hero-section">
        <div className="hero-bg-overlay"></div>
        <div className="hero-content animate-fade-in">
          <span className="hero-badge"><FaPlaneDeparture /> Explore the World Differently</span>
          <h1 className="hero-title">Discover Your Next Adventure</h1>
          <p className="hero-subtitle">
            Get instant country facts, dynamic tourist attractions, interactive maps, and real-time weather analytics powered by GlobeTrek AI.
          </p>

          {/* Search bar container */}
          <div className="hero-search-wrapper" ref={suggestionRef}>
            <form onSubmit={handleSearchSubmit} className="hero-search-form glass-panel">
              <FaSearch className="search-bar-icon" />
              <input
                type="text"
                placeholder="Search any country (e.g. India, Japan, France, Brazil...)"
                className="search-bar-input"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => searchQuery.trim().length > 1 && setShowSuggestions(true)}
              />
              <button type="submit" className="btn-primary search-bar-btn">Search</button>
            </form>

            {/* Auto-suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <ul className="search-suggestions-dropdown glass-panel">
                {suggestions.map((country) => (
                  <li key={country.cca3} onClick={() => handleSuggestionClick(country)}>
                    <img src={country.flags?.png} alt="" className="suggestion-flag" />
                    <span className="suggestion-name">{country.name.common}</span>
                    <span className="suggestion-capital text-muted">, {country.capital ? country.capital[0] : ''}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="hero-cta-group">
            <Link to="/explore" className="btn-primary">Explore Destinations <FaArrowRight /></Link>
            <Link to="/about" className="btn-secondary">How it Works</Link>
          </div>
        </div>
      </header>

      {/* 2. STATS COUNTER BAR */}
      <section className="stats-bar-section">
        <div className="section-container stats-bar-grid glass-panel">
          <div className="bar-stat-item">
            <FaGlobeAmericas className="bar-stat-icon text-primary" />
            <div className="bar-stat-info">
              <h3>240+</h3>
              <span>Countries Supported</span>
            </div>
          </div>
          <div className="bar-stat-item">
            <FaPassport className="bar-stat-icon text-secondary" />
            <div className="bar-stat-info">
              <h3>1,000+</h3>
              <span>Tourist Attractions</span>
            </div>
          </div>
          <div className="bar-stat-item">
            <FaMapMarkedAlt className="bar-stat-icon text-primary" />
            <div className="bar-stat-info">
              <h3>100%</h3>
              <span>Interactive Map Views</span>
            </div>
          </div>
          <div className="bar-stat-item">
            <FaUsers className="bar-stat-icon text-secondary" />
            <div className="bar-stat-info">
              <h3>10K+</h3>
              <span>Satisfied Travelers</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY BROWSER */}
      <section className="section-container categories-section">
        <h2 className="section-title">Explore by <span>Category</span></h2>
        <p className="section-subtitle">Find destinations customized to your personal traveling style</p>

        <div className="categories-grid">
          <Link to="/explore?category=Beaches" className="category-card glass-panel glass-panel-hover">
            <div className="category-icon-wrapper beach-color">
              <FaUmbrellaBeach />
            </div>
            <h3>Beaches</h3>
            <p>Golden sand coastlines, tropical reefs, and coastal retreats.</p>
          </Link>

          <Link to="/explore?category=Mountains" className="category-card glass-panel glass-panel-hover">
            <div className="category-icon-wrapper mountain-color">
              <FaMountain />
            </div>
            <h3>Mountains</h3>
            <p>Alpine valleys, majestic mountain peaks, and cool forests.</p>
          </Link>

          <Link to="/explore?category=Historical Places" className="category-card glass-panel glass-panel-hover">
            <div className="category-icon-wrapper historical-color">
              <FaHistory />
            </div>
            <h3>Historical Places</h3>
            <p>UNESCO sites, medieval castles, ruins, and museums.</p>
          </Link>

          <Link to="/explore?category=Adventure" className="category-card glass-panel glass-panel-hover">
            <div className="category-icon-wrapper adventure-color">
              <FaMapMarkedAlt />
            </div>
            <h3>Adventure</h3>
            <p>Safaris, hiking trails, diving spots, and extreme sports.</p>
          </Link>
        </div>
      </section>

      {/* 4. POPULAR COUNTRIES SECTION */}
      <section className="section-container popular-countries-section">
        <h2 className="section-title">Popular <span>Countries</span></h2>
        <p className="section-subtitle">Top-rated tourist nations searched by travelers worldwide</p>

        <div className="popular-countries-grid">
          {POPULAR_COUNTRIES_LIST.map((country) => (
            <Link to={`/country/${country.code}`} key={country.code} className="popular-country-card glass-panel glass-panel-hover">
              <div className="popular-country-img-wrapper">
                <img src={country.image} alt={country.name} className="popular-country-img" loading="lazy" />
              </div>
              <div className="popular-country-body">
                <h3>{country.name}</h3>
                <p>{country.description}</p>
                <span className="popular-country-link">Explore <FaArrowRight /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. WEATHER HIGHLIGHTS BAR */}
      <section className="section-container live-weather-highlights-section">
        <h2 className="section-title">Live Weather <span>Highlights</span></h2>
        <p className="section-subtitle">Real-time local forecasts in key international transit hubs</p>

        {weatherLoading ? (
          <div className="spinner-container">
            <div className="spinner"></div>
            <p>Loading live global forecasts...</p>
          </div>
        ) : (
          <div className="weather-highlights-grid">
            {weatherHighlights.map((spot, idx) => (
              <div key={idx} className="weather-highlight-card glass-panel">
                <div className="weather-hl-header">
                  <h3>{spot.name}</h3>
                  <span>{spot.country}</span>
                </div>
                <div className="weather-hl-body">
                  <span className="weather-hl-emoji">{spot.emoji}</span>
                  <div className="weather-hl-temp">
                    <span className="hl-temp-number">{spot.temp}°C</span>
                    <span className="hl-temp-desc">{spot.cond}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 6. FEATURED ATTRACTIONS */}
      <section className="section-container featured-attractions-section">
        <h2 className="section-title">Featured <span>Attractions</span></h2>
        <p className="section-subtitle">Hand-picked wonder destinations to add to your bucket list</p>

        <div className="featured-attractions-grid">
          {homeAttractions.map((attr) => (
            <div key={attr.id} className="featured-attraction-wrapper" onClick={() => navigate(`/attraction/${attr.id}?code=${attr.id === 'taj_mahal' || attr.id === 'jaipur_palace' || attr.id === 'kerala_backwaters' ? 'IND' : attr.id === 'mount_fuji' || attr.id === 'fushimi_inari' ? 'JPN' : 'FRA'}`)}>
              <div className="featured-attraction-card glass-panel glass-panel-hover">
                <div className="feat-img-wrapper">
                  <img src={attr.image} alt={attr.name} className="feat-img" loading="lazy" />
                  <span className="feat-category">{attr.category}</span>
                </div>
                <div className="feat-body">
                  <div className="feat-header">
                    <h3>{attr.name}</h3>
                    <div className="feat-rating">
                      <FaStar className="star-icon" />
                      <span>{attr.rating}</span>
                    </div>
                  </div>
                  <p className="feat-location">{attr.location}</p>
                  <p className="feat-desc">{attr.description}</p>
                  <span className="feat-details-btn">View Details <FaArrowRight /></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className="section-container testimonials-section">
        <h2 className="section-title">What Travelers <span>Say</span></h2>
        <p className="section-subtitle">Real experiences from travelers using GlobeTrek AI</p>

        <div className="testimonials-grid">
          <div className="testimonial-card glass-panel">
            <p className="testimonial-text">
              "GlobeTrek AI made my trip planning to Japan incredibly easy. Finding Mount Fuji's coordinates, nearby sites, and live weather conditions took seconds. Perfect for students and travelers!"
            </p>
            <div className="testimonial-user">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aria" alt="Aria Vance" className="testimonial-avatar" />
              <div className="testimonial-user-info">
                <h4>Aria Vance</h4>
                <span>Backpacker</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card glass-panel">
            <p className="testimonial-text">
              "The glassmorphic dashboard is beautiful, and the offline caching is a lifesaver. I saved several places to my bucket list and checked them off as I went. Highly recommended college project!"
            </p>
            <div className="testimonial-user">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" alt="Marcus Brody" className="testimonial-avatar" />
              <div className="testimonial-user-info">
                <h4>Marcus Brody</h4>
                <span>Adventure Tourist</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card glass-panel">
            <p className="testimonial-text">
              "I love the Live Weather integration! Checking wind speeds and temperatures before visiting Copacabana beach helped us pick the perfect afternoon. This app is incredibly detailed."
            </p>
            <div className="testimonial-user">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Helena" alt="Helena Rostova" className="testimonial-avatar" />
              <div className="testimonial-user-info">
                <h4>Helena Rostova</h4>
                <span>Vlogger</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

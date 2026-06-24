// GlobeTrek AI Explore Page Component
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { countryService } from '../services/countryService';
import { getAllCuratedAttractions, generateAttractions } from '../services/dataService';
import CountryCard from '../components/CountryCard';
import AttractionCard from '../components/AttractionCard';
import { FaSearch, FaGlobe, FaCompass, FaMapMarkedAlt, FaFilter } from 'react-icons/fa';
import './Explore.css';

export default function Explore() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialCategory = searchParams.get('category') || '';
  const initialSearch = searchParams.get('search') || '';

  // Core Data States
  const [countries, setCountries] = useState([]);
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Tab State
  const [exploreTab, setExploreTab] = useState(initialCategory ? 'attractions' : 'countries'); // countries, attractions

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'All');

  // Load countries and curated attractions on mount
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const countryList = await countryService.getAllCountries();
        setCountries(countryList);

        // Fetch curated attractions
        const curated = getAllCuratedAttractions();
        
        // Let's also dynamically generate some attractions for other major countries to expand our database
        const popularCodes = ["IND", "JPN", "FRA", "BRA", "EGY", "ITA", "USA", "AUS"];
        const extraAttractions = [];
        
        countryList.forEach(c => {
          // If the country is not one of the pre-coded ones, we can dynamically add its generated attractions 
          // to our general attractions explore tab so the user can search them!
          if (!popularCodes.includes(c.cca3) && (c.cca3 === 'CAN' || c.cca3 === 'GBR' || c.cca3 === 'DEU' || c.cca3 === 'ESP' || c.cca3 === 'ZAF')) {
            const generated = generateAttractions(c.cca3, c.name.common, c.latlng, c.region);
            extraAttractions.push(...generated);
          }
        });

        setAttractions([...curated, ...extraAttractions]);
      } catch (err) {
        console.error("Failed to load explore data", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Update query state if search parameter updates
  useEffect(() => {
    if (initialSearch) {
      setSearchQuery(initialSearch);
    }
  }, [initialSearch]);

  // Filtering Logic
  const filteredCountries = countries.filter(country => {
    const matchesSearch = country.name?.common?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          country.capital?.[0]?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || country.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const filteredAttractions = attractions.filter(attr => {
    const matchesSearch = attr.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          attr.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (attr.countryName && attr.countryName.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || attr.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="section-container explore-page-wrapper animate-fade-in">
      <div className="explore-header-card text-center">
        <h2 className="section-title">Explore <span>Destinations</span></h2>
        <p className="section-subtitle">Search any country, filter by regions, or look up attractions by category</p>
        
        {/* Toggle Explore Tabs */}
        <div className="explore-toggle-tabs glass-panel">
          <button 
            className={`explore-tab-btn ${exploreTab === 'countries' ? 'active' : ''}`}
            onClick={() => { setExploreTab('countries'); setSearchQuery(''); }}
          >
            <FaGlobe className="tab-icon" /> Countries ({filteredCountries.length})
          </button>
          <button 
            className={`explore-tab-btn ${exploreTab === 'attractions' ? 'active' : ''}`}
            onClick={() => { setExploreTab('attractions'); setSelectedCategory('All'); setSearchQuery(''); }}
          >
            <FaCompass className="tab-icon" /> Attractions ({filteredAttractions.length})
          </button>
        </div>
      </div>

      {/* SEARCH AND FILTER BAR */}
      <div className="explore-controls-panel glass-panel">
        
        {/* Search Field */}
        <div className="explore-search-input-wrapper">
          <FaSearch className="controls-search-icon" />
          <input
            type="text"
            className="form-control explore-search-bar"
            placeholder={exploreTab === 'countries' ? "Search countries by name or capital..." : "Search attractions by name, city, or country..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="explore-filters-wrapper">
          <FaFilter className="filters-icon text-primary" />
          {exploreTab === 'countries' ? (
            <select 
              className="form-control filter-select"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
            >
              <option value="All">All Regions</option>
              <option value="Asia">Asia</option>
              <option value="Europe">Europe</option>
              <option value="Americas">Americas</option>
              <option value="Africa">Africa</option>
              <option value="Oceania">Oceania</option>
            </select>
          ) : (
            <select 
              className="form-control filter-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Beaches">Beaches</option>
              <option value="Mountains">Mountains</option>
              <option value="Historical Places">Historical Places</option>
              <option value="Adventure">Adventure</option>
            </select>
          )}
        </div>

      </div>

      {/* RESULTS DISPLAY GRID */}
      {loading ? (
        <div className="spinner-container">
          <div className="spinner"></div>
          <p>Assembling details for explore index...</p>
        </div>
      ) : (
        <>
          {exploreTab === 'countries' ? (
            filteredCountries.length === 0 ? (
              <div className="explore-empty-state glass-panel text-center">
                <FaGlobe className="empty-state-icon" />
                <h3>No Countries Found</h3>
                <p className="text-muted">No countries match your search parameters. Try adjusting your spelling or region filter.</p>
                {searchQuery.trim() && (
                  <button 
                    className="btn-primary" 
                    onClick={() => {
                      const code = `DYNAMIC_${searchQuery.trim().replace(/\s+/g, '_').toUpperCase()}`;
                      navigate(`/country/${code}`);
                    }}
                    style={{ marginTop: '16px' }}
                  >
                    Create Guide for "{searchQuery.trim()}"
                  </button>
                )}
              </div>
            ) : (
              <div className="explore-results-grid countries-grid">
                {filteredCountries.map(country => (
                  <CountryCard key={country.cca3} country={countryService.formatCountryData(country)} />
                ))}
              </div>
            )
          ) : (
            filteredAttractions.length === 0 ? (
              <div className="explore-empty-state glass-panel text-center">
                <FaMapMarkedAlt className="empty-state-icon" />
                <h3>No Attractions Found</h3>
                <p className="text-muted">No tourist attractions match your search criteria. Try typing a different term.</p>
                {searchQuery.trim() && (
                  <button 
                    className="btn-primary" 
                    onClick={() => {
                      const id = `DYNAMIC_${searchQuery.trim().replace(/\s+/g, '_').toLowerCase()}_heritage_site`;
                      navigate(`/attraction/${id}?code=GLOBAL&cname=Explore`);
                    }}
                    style={{ marginTop: '16px' }}
                  >
                    Explore details for "{searchQuery.trim()}"
                  </button>
                )}
              </div>
            ) : (
              <div className="explore-results-grid attractions-grid">
                {filteredAttractions.map(attr => (
                  <AttractionCard 
                    key={attr.id} 
                    attraction={attr} 
                    countryCode={attr.countryCode || attr.id.split('_')[0].toUpperCase()}
                    countryName={attr.countryName || "Explore"} 
                  />
                ))}
              </div>
            )
          )}
        </>
      )}

    </div>
  );
}

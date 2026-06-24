// GlobeTrek AI Profile Dashboard Page Component
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTravel } from '../context/TravelContext';
import { FaUserEdit, FaPalette, FaSignOutAlt, FaGlobe, FaHeart, FaListUl, FaSearch, FaCheckCircle, FaTrashAlt, FaPlus, FaTimes, FaCamera } from 'react-icons/fa';
import CountryCard from '../components/CountryCard';
import AttractionCard from '../components/AttractionCard';
import './Profile.css';

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const { 
    favCountries, 
    favAttractions, 
    bucketList, 
    recentSearches, 
    viewedCount, 
    theme, 
    setTheme,
    toggleBucketVisited,
    removeFromBucketList,
    addToBucketList,
    clearRecentSearches
  } = useTravel();
  
  const navigate = useNavigate();

  // Redirect to login if user session doesn't exist
  if (!user) {
    React.useEffect(() => {
      navigate('/login');
    }, [navigate]);
    return null;
  }

  // Edit Profile States
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [avatarSeed, setAvatarSeed] = useState(user.name);
  const [editError, setEditError] = useState('');

  // Bucket list entry state
  const [newBucketDest, setNewBucketDest] = useState('');
  const [newBucketCountry, setNewBucketCountry] = useState('');

  // Tab State for favorites
  const [favTab, setFavTab] = useState('countries'); // countries, attractions

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setEditError('');

    if (!editName.trim()) {
      setEditError("Name cannot be empty.");
      return;
    }

    const newAvatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(avatarSeed)}`;
    updateProfile(editName, newAvatar);
    setIsEditing(false);
  };

  const handleAddBucketItem = (e) => {
    e.preventDefault();
    if (!newBucketDest.trim()) return;

    addToBucketList(newBucketDest, newBucketCountry);
    setNewBucketDest('');
    setNewBucketCountry('');
  };

  // Generate random avatar seed
  const rollAvatar = () => {
    const words = ["Adventure", "Wander", "Nomad", "Summit", "Voyager", "Treker", "Explorer", "Globe", "Ocean", "Forest"];
    const randWord = words[Math.floor(Math.random() * words.length)] + Math.floor(Math.random() * 100);
    setAvatarSeed(randWord);
  };

  return (
    <div className="section-container profile-container animate-fade-in">
      <div className="profile-dashboard-layout">
        
        {/* LEFT COLUMN: Account Profile Card */}
        <div className="profile-left-col">
          
          {/* Header Card */}
          <div className="profile-card glass-panel text-center">
            
            {!isEditing ? (
              <div className="profile-view-state">
                <div className="profile-avatar-wrapper">
                  <img src={user.avatar} alt={user.name} className="profile-large-avatar" />
                </div>
                <h3 className="profile-name-title">{user.name}</h3>
                <p className="profile-email-text">{user.email}</p>
                
                <button className="btn-secondary btn-edit-profile" onClick={() => { setIsEditing(true); setEditName(user.name); }}>
                  <FaUserEdit /> Edit Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleUpdateProfile} className="profile-edit-form">
                <div className="profile-avatar-wrapper edit-avatar">
                  <img 
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(avatarSeed)}`} 
                    alt="Preview" 
                    className="profile-large-avatar" 
                  />
                  <button type="button" className="roll-avatar-btn" onClick={rollAvatar} title="Generate random avatar logo">
                    <FaCamera />
                  </button>
                </div>
                
                {editError && <div className="auth-alert auth-alert-danger">{editError}</div>}

                <div className="form-group">
                  <label className="form-label" htmlFor="profile-name-edit">Full Name</label>
                  <input
                    id="profile-name-edit"
                    type="text"
                    className="form-control"
                    value={editName}
                    onChange={(e) => { setEditName(e.target.value); setAvatarSeed(e.target.value); }}
                  />
                </div>

                <div className="edit-form-buttons">
                  <button type="submit" className="btn-primary edit-save-btn">Save</button>
                  <button type="button" className="btn-secondary edit-cancel-btn" onClick={() => setIsEditing(false)}>
                    <FaTimes />
                  </button>
                </div>
              </form>
            )}

            <hr className="profile-hr" />

            {/* Account Settings */}
            <div className="profile-account-settings">
              <h4 className="settings-title">Customize Theme</h4>
              <div className="theme-selector-grid">
                <button 
                  className={`theme-dot dot-cyan ${theme === 'cyan' ? 'active' : ''}`}
                  onClick={() => setTheme('cyan')}
                  title="Cyan Theme"
                ></button>
                <button 
                  className={`theme-dot dot-sky ${theme === 'sky' ? 'active' : ''}`}
                  onClick={() => setTheme('sky')}
                  title="Sky Blue Theme"
                ></button>
                <button 
                  className={`theme-dot dot-emerald ${theme === 'emerald' ? 'active' : ''}`}
                  onClick={() => setTheme('emerald')}
                  title="Emerald Green Theme"
                ></button>
                <button 
                  className={`theme-dot dot-purple ${theme === 'purple' ? 'active' : ''}`}
                  onClick={() => setTheme('purple')}
                  title="Purple Theme"
                ></button>
              </div>

              <div className="account-action-buttons">
                <button className="btn-danger logout-btn-full" onClick={handleLogout}>
                  <FaSignOutAlt /> Log Out
                </button>
              </div>
            </div>

          </div>

          {/* Recent Searches */}
          <div className="profile-card glass-panel recent-searches-box">
            <div className="recent-searches-header">
              <h4>Recent Searches</h4>
              {recentSearches.length > 0 && (
                <button className="clear-history-btn" onClick={clearRecentSearches}>Clear</button>
              )}
            </div>
            {recentSearches.length === 0 ? (
              <p className="empty-searches text-muted">No searches yet. Try looking up a country!</p>
            ) : (
              <ul className="recent-searches-list">
                {recentSearches.map((search, idx) => (
                  <li key={idx} className="recent-search-item" onClick={() => navigate(`/country/${search.code}`)}>
                    <FaSearch className="search-list-icon" />
                    <span className="search-name">{search.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: Statistics and Lists */}
        <div className="profile-right-col">
          
          {/* STATS SECTION */}
          <div className="profile-stats-grid">
            <div className="stat-card glass-panel">
              <FaGlobe className="stat-icon text-secondary" />
              <div className="stat-info">
                <h3>{viewedCount}</h3>
                <span>Countries Viewed</span>
              </div>
            </div>
            
            <div className="stat-card glass-panel">
              <FaHeart className="stat-icon text-danger" />
              <div className="stat-info">
                <h3>{favCountries.length + favAttractions.length}</h3>
                <span>Saved Favorites</span>
              </div>
            </div>

            <div className="stat-card glass-panel">
              <FaListUl className="stat-icon text-primary" />
              <div className="stat-info">
                <h3>{bucketList.length}</h3>
                <span>Bucket List Items</span>
              </div>
            </div>

            <div className="stat-card glass-panel">
              <FaSearch className="stat-icon text-warning" />
              <div className="stat-info">
                <h3>{recentSearches.length}</h3>
                <span>Recent Queries</span>
              </div>
            </div>
          </div>

          {/* MY FAVORITES SECTION */}
          <div className="dashboard-section glass-panel">
            <div className="section-tab-header">
              <h3>My Favorites</h3>
              <div className="tab-buttons">
                <button 
                  className={`tab-btn ${favTab === 'countries' ? 'active' : ''}`}
                  onClick={() => setFavTab('countries')}
                >
                  Countries ({favCountries.length})
                </button>
                <button 
                  className={`tab-btn ${favTab === 'attractions' ? 'active' : ''}`}
                  onClick={() => setFavTab('attractions')}
                >
                  Attractions ({favAttractions.length})
                </button>
              </div>
            </div>

            <div className="tab-content">
              {favTab === 'countries' ? (
                favCountries.length === 0 ? (
                  <div className="empty-dashboard-tab">
                    <FaGlobe className="empty-icon" />
                    <p>No favorited countries saved yet.</p>
                    <button className="btn-secondary" onClick={() => navigate('/explore')}>Explore Countries</button>
                  </div>
                ) : (
                  <div className="dashboard-cards-grid">
                    {favCountries.map(country => (
                      <CountryCard key={country.code} country={country} />
                    ))}
                  </div>
                )
              ) : (
                favAttractions.length === 0 ? (
                  <div className="empty-dashboard-tab">
                    <FaHeart className="empty-icon" />
                    <p>No saved tourist attractions yet.</p>
                    <button className="btn-secondary" onClick={() => navigate('/explore')}>Explore Attractions</button>
                  </div>
                ) : (
                  <div className="dashboard-cards-grid">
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

          {/* MY BUCKET LIST SECTION */}
          <div className="dashboard-section glass-panel">
            <h3>Travel Bucket List</h3>
            
            {/* Quick Add Form */}
            <form onSubmit={handleAddBucketItem} className="bucket-add-form">
              <input 
                type="text" 
                placeholder="Where is your dream destination?"
                className="form-control bucket-input-dest"
                value={newBucketDest}
                onChange={(e) => setNewBucketDest(e.target.value)}
                required
              />
              <input 
                type="text" 
                placeholder="Country (Optional)"
                className="form-control bucket-input-country"
                value={newBucketCountry}
                onChange={(e) => setNewBucketCountry(e.target.value)}
              />
              <button type="submit" className="btn-primary bucket-add-btn">
                <FaPlus /> Add
              </button>
            </form>

            {/* List */}
            {bucketList.length === 0 ? (
              <div className="empty-dashboard-tab">
                <FaListUl className="empty-icon" />
                <p>Your bucket list is currently empty. Start dreaming!</p>
              </div>
            ) : (
              <div className="bucket-list-container">
                {bucketList.map(item => (
                  <div key={item.id} className={`bucket-list-item ${item.visited ? 'visited' : ''}`}>
                    <div className="bucket-item-left" onClick={() => toggleBucketVisited(item.id)}>
                      <FaCheckCircle className={`visited-check-icon ${item.visited ? 'checked' : ''}`} />
                      <div className="bucket-item-info">
                        <span className="bucket-item-name">{item.name}</span>
                        {item.countryName && (
                          <span className="bucket-item-country text-muted">{item.countryName}</span>
                        )}
                      </div>
                    </div>
                    <button 
                      className="bucket-delete-btn" 
                      onClick={() => removeFromBucketList(item.id)}
                      title="Remove destination"
                    >
                      <FaTrashAlt />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

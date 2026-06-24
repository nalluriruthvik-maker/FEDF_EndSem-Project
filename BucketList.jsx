// GlobeTrek AI BucketList Page Component
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTravel } from '../context/TravelContext';
import { FaListUl, FaPlus, FaCheckCircle, FaTrashAlt, FaLock } from 'react-icons/fa';
import './BucketList.css';

export default function BucketList() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { 
    bucketList, 
    addToBucketList, 
    toggleBucketVisited, 
    removeFromBucketList 
  } = useTravel();

  const [destName, setDestName] = useState('');
  const [countryName, setCountryName] = useState('');

  // Protect page: redirect to login if no session is active
  if (!user) {
    React.useEffect(() => {
      navigate('/login');
    }, [navigate]);

    return (
      <div className="section-container text-center access-denied animate-fade-in">
        <FaLock className="lock-icon" />
        <h2>Authentication Required</h2>
        <p className="text-muted">You must be logged in to manage your custom travel bucket lists.</p>
        <button className="btn-primary" onClick={() => navigate('/login')}>Login Now</button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!destName.trim()) return;

    addToBucketList(destName, countryName);
    setDestName('');
    setCountryName('');
  };

  // Group by Visited Status
  const itemsPlanned = bucketList.filter(item => !item.visited);
  const itemsVisited = bucketList.filter(item => item.visited);

  return (
    <div className="section-container bucket-list-page animate-fade-in">
      
      <div className="bucket-header text-center">
        <span className="bucket-title-badge"><FaListUl /> Travel Goals</span>
        <h2 className="section-title">My <span>Bucket List</span></h2>
        <p className="section-subtitle">Plan and track your absolute dream destinations around the globe</p>
      </div>

      <div className="bucket-page-layout">
        
        {/* LEFT COLUMN: Add New Destination Card */}
        <div className="bucket-page-left">
          <div className="glass-panel add-bucket-card">
            <h3>Add Destination Goal</h3>
            <p className="text-muted text-sm mb-4">Input details for your next planned holiday spot.</p>
            
            <form onSubmit={handleSubmit} className="bucket-page-form">
              <div className="form-group">
                <label className="form-label" htmlFor="destination-input">Destination Name</label>
                <input
                  id="destination-input"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Kyoto, Grand Canyon, Eiffel Tower"
                  value={destName}
                  onChange={(e) => setDestName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="country-input">Country Location</label>
                <input
                  id="country-input"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Japan, USA, France"
                  value={countryName}
                  onChange={(e) => setCountryName(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary bucket-submit-btn">
                <FaPlus /> Add to Bucket List
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: Items List */}
        <div className="bucket-page-right">
          
          {/* Main Bucket list panels */}
          <div className="glass-panel bucket-panel-box">
            
            {bucketList.length === 0 ? (
              <div className="empty-bucket-state text-center">
                <FaListUl className="empty-bucket-icon" />
                <h3>Your Bucket List is Empty</h3>
                <p className="text-muted">Start adding travel goals in the left column form to populate your dashboard!</p>
              </div>
            ) : (
              <div className="bucket-page-items-group">
                
                {/* Planned Destinations */}
                {itemsPlanned.length > 0 && (
                  <div className="bucket-sub-group">
                    <h4 className="sub-group-title">Planned Journeys ({itemsPlanned.length})</h4>
                    <div className="bucket-list-items-grid">
                      {itemsPlanned.map(item => (
                        <div key={item.id} className="bucket-list-item-card">
                          <div className="bucket-item-content" onClick={() => toggleBucketVisited(item.id)}>
                            <FaCheckCircle className="visited-check-icon" />
                            <div className="bucket-item-text">
                              <span className="item-name">{item.name}</span>
                              {item.countryName && <span className="item-country text-muted">{item.countryName}</span>}
                            </div>
                          </div>
                          <button className="delete-btn" onClick={() => removeFromBucketList(item.id)} title="Remove Item">
                            <FaTrashAlt />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Visited Destinations */}
                {itemsVisited.length > 0 && (
                  <div className="bucket-sub-group visited-group">
                    <h4 className="sub-group-title">Completed Travels 🎉 ({itemsVisited.length})</h4>
                    <div className="bucket-list-items-grid">
                      {itemsVisited.map(item => (
                        <div key={item.id} className="bucket-list-item-card completed">
                          <div className="bucket-item-content" onClick={() => toggleBucketVisited(item.id)}>
                            <FaCheckCircle className="visited-check-icon checked" />
                            <div className="bucket-item-text">
                              <span className="item-name">{item.name}</span>
                              {item.countryName && <span className="item-country text-muted">{item.countryName}</span>}
                            </div>
                          </div>
                          <button className="delete-btn" onClick={() => removeFromBucketList(item.id)} title="Remove Item">
                            <FaTrashAlt />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

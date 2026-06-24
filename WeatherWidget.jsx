// GlobeTrek AI WeatherWidget Component
import React from 'react';
import { FaTemperatureHigh, FaWind, FaTint, FaRegClock } from 'react-icons/fa';
import './WeatherWidget.css';

export default function WeatherWidget({ weatherData, placeName = "this location" }) {
  if (!weatherData) {
    return (
      <div className="weather-widget glass-panel loading-weather">
        <div className="spinner"></div>
        <p>Fetching live weather details...</p>
      </div>
    );
  }

  const { temperature, humidity, windSpeed, condition, icon } = weatherData;

  return (
    <div className="weather-widget glass-panel">
      <div className="weather-widget-header">
        <div className="weather-place">
          <h4>Live Weather Highlights</h4>
          <span>Current conditions for {placeName}</span>
        </div>
        <div className="weather-live-indicator">
          <FaRegClock className="live-clock-icon" />
          <span>Live Update</span>
        </div>
      </div>

      <div className="weather-widget-body">
        
        {/* Main Temperature Display */}
        <div className="temp-display-container">
          <span className="weather-large-emoji">{icon}</span>
          <div className="temp-info">
            <span className="temp-number">{temperature}°C</span>
            <span className="weather-condition-label">{condition}</span>
          </div>
        </div>

        {/* Weather Metrics Grid */}
        <div className="weather-metrics-grid">
          
          <div className="weather-metric-item">
            <div className="metric-icon-circle temp-icon">
              <FaTemperatureHigh />
            </div>
            <div className="metric-values">
              <span className="metric-val">{temperature}°C</span>
              <span className="metric-lbl">Feels Like</span>
            </div>
          </div>

          <div className="weather-metric-item">
            <div className="metric-icon-circle humidity-icon">
              <FaTint />
            </div>
            <div className="metric-values">
              <span className="metric-val">{humidity}%</span>
              <span className="metric-lbl">Humidity</span>
            </div>
          </div>

          <div className="weather-metric-item">
            <div className="metric-icon-circle wind-icon">
              <FaWind />
            </div>
            <div className="metric-values">
              <span className="metric-val">{windSpeed} km/h</span>
              <span className="metric-lbl">Wind Speed</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

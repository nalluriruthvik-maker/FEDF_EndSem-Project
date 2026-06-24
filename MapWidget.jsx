// GlobeTrek AI MapWidget Component
import React from 'react';
import { FaMapMarkedAlt } from 'react-icons/fa';
import './MapWidget.css';

export default function MapWidget({ latitude, longitude, name = "Destination Location" }) {
  // Check if coordinates exist
  const hasCoords = latitude !== undefined && longitude !== undefined && latitude !== null && longitude !== null;

  // Render Google Maps iframe embed by query coordinate
  const mapUrl = hasCoords 
    ? `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=12&ie=UTF8&iwloc=&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(name)}&t=&z=12&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="map-widget glass-panel">
      <div className="map-widget-header">
        <FaMapMarkedAlt className="map-header-icon text-primary" />
        <div className="map-header-text">
          <h4>Interactive Destination Map</h4>
          {hasCoords && (
            <span className="coordinates-text">
              Latitude: {latitude.toFixed(4)}° | Longitude: {longitude.toFixed(4)}°
            </span>
          )}
        </div>
      </div>
      <div className="map-widget-body">
        <iframe
          title={`Map of ${name}`}
          className="map-iframe"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src={mapUrl}
          loading="lazy"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

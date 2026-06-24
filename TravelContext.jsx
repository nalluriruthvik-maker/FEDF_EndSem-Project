// GlobeTrek AI Travel Data Context
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const TravelContext = createContext();

export function TravelProvider({ children }) {
  const { user } = useAuth();
  
  const [favCountries, setFavCountries] = useState([]);
  const [favAttractions, setFavAttractions] = useState([]);
  const [bucketList, setBucketList] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [viewedCount, setViewedCount] = useState(0);
  const [theme, setTheme] = useState('cyan'); // cyan, sky, emerald, purple

  // Initialize/Load user-specific data whenever user changes
  useEffect(() => {
    if (user) {
      const email = user.email.toLowerCase();
      const savedCountries = localStorage.getItem(`globetrek_${email}_fav_countries`);
      const savedAttractions = localStorage.getItem(`globetrek_${email}_fav_attractions`);
      const savedBucket = localStorage.getItem(`globetrek_${email}_bucket_list`);
      const savedSearches = localStorage.getItem(`globetrek_${email}_recent_searches`);
      const savedViewed = localStorage.getItem(`globetrek_${email}_viewed_count`);
      const savedTheme = localStorage.getItem(`globetrek_${email}_theme`);

      setFavCountries(savedCountries ? JSON.parse(savedCountries) : []);
      setFavAttractions(savedAttractions ? JSON.parse(savedAttractions) : []);
      setBucketList(savedBucket ? JSON.parse(savedBucket) : []);
      setRecentSearches(savedSearches ? JSON.parse(savedSearches) : []);
      setViewedCount(savedViewed ? parseInt(savedViewed, 10) : 0);
      setTheme(savedTheme || 'cyan');
    } else {
      // Clear states when user logs out
      setFavCountries([]);
      setFavAttractions([]);
      setBucketList([]);
      setRecentSearches([]);
      setViewedCount(0);
      setTheme('cyan');
    }
  }, [user]);

  // Apply visual theme selection
  useEffect(() => {
    if (user) {
      const email = user.email.toLowerCase();
      localStorage.setItem(`globetrek_${email}_theme`, theme);
    }
    
    // Apply dynamic theme color tokens to CSS document element
    const root = document.documentElement;
    if (theme === 'cyan') {
      root.style.setProperty('--primary-color', '#00D4AA');
      root.style.setProperty('--border-glow', 'rgba(0, 212, 170, 0.3)');
    } else if (theme === 'sky') {
      root.style.setProperty('--primary-color', '#38BDF8');
      root.style.setProperty('--border-glow', 'rgba(56, 189, 248, 0.3)');
    } else if (theme === 'emerald') {
      root.style.setProperty('--primary-color', '#10B981');
      root.style.setProperty('--border-glow', 'rgba(16, 185, 129, 0.3)');
    } else if (theme === 'purple') {
      root.style.setProperty('--primary-color', '#A78BFA');
      root.style.setProperty('--border-glow', 'rgba(167, 139, 250, 0.3)');
    }
  }, [theme, user]);

  // Helper to save data to local storage
  const saveToStorage = (key, data) => {
    if (user) {
      const email = user.email.toLowerCase();
      localStorage.setItem(`globetrek_${email}_${key}`, JSON.stringify(data));
    }
  };

  // Add country details view count incrementer
  const incrementViewedCount = () => {
    if (!user) return;
    const newCount = viewedCount + 1;
    setViewedCount(newCount);
    if (user) {
      localStorage.setItem(`globetrek_${user.email.toLowerCase()}_viewed_count`, newCount.toString());
    }
  };

  // Toggle favorite country
  const toggleFavCountry = (country) => {
    if (!user) return false;
    
    let updated;
    const isFav = favCountries.some(c => c.code === country.code);
    
    if (isFav) {
      updated = favCountries.filter(c => c.code !== country.code);
    } else {
      updated = [...favCountries, country];
    }
    
    setFavCountries(updated);
    saveToStorage('fav_countries', updated);
    return !isFav; // returns if it's now favorited
  };

  // Toggle favorite attraction
  const toggleFavAttraction = (attraction) => {
    if (!user) return false;
    
    let updated;
    const isFav = favAttractions.some(a => a.id === attraction.id);
    
    if (isFav) {
      updated = favAttractions.filter(a => a.id !== attraction.id);
    } else {
      updated = [...favAttractions, attraction];
    }
    
    setFavAttractions(updated);
    saveToStorage('fav_attractions', updated);
    return !isFav;
  };

  // Add search term to history
  const addRecentSearch = (countryName, countryCode) => {
    if (!user) return;
    
    // Filter duplicates
    const searchItem = { name: countryName, code: countryCode, timestamp: Date.now() };
    const filtered = recentSearches.filter(s => s.code !== countryCode);
    const updated = [searchItem, ...filtered].slice(0, 8); // cap at 8 searches
    
    setRecentSearches(updated);
    saveToStorage('recent_searches', updated);
  };

  // Clear search history
  const clearRecentSearches = () => {
    setRecentSearches([]);
    saveToStorage('recent_searches', []);
  };

  // Bucket List handlers
  const addToBucketList = (destinationName, countryName = "", countryCode = "") => {
    if (!user) return;
    
    const newItem = {
      id: `bucket_${Date.now()}`,
      name: destinationName,
      countryName,
      countryCode,
      visited: false,
      createdAt: Date.now()
    };
    
    const updated = [newItem, ...bucketList];
    setBucketList(updated);
    saveToStorage('bucket_list', updated);
  };

  const toggleBucketVisited = (id) => {
    const updated = bucketList.map(item => {
      if (item.id === id) {
        return { ...item, visited: !item.visited };
      }
      return item;
    });
    setBucketList(updated);
    saveToStorage('bucket_list', updated);
  };

  const removeFromBucketList = (id) => {
    const updated = bucketList.filter(item => item.id !== id);
    setBucketList(updated);
    saveToStorage('bucket_list', updated);
  };

  return (
    <TravelContext.Provider value={{
      favCountries,
      favAttractions,
      bucketList,
      recentSearches,
      viewedCount,
      theme,
      setTheme,
      incrementViewedCount,
      toggleFavCountry,
      toggleFavAttraction,
      addRecentSearch,
      clearRecentSearches,
      addToBucketList,
      toggleBucketVisited,
      removeFromBucketList
    }}>
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error('useTravel must be used within a TravelProvider');
  }
  return context;
}

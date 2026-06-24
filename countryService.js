// GlobeTrek AI Country API Services using REST Countries API
import axios from 'axios';

const BASE_URL = 'https://restcountries.com/v3.1';

// Fallback in-memory cache for auto-suggestions and offline usage
let cachedCountries = [];

// Fallback static data if API is offline
const OFFLINE_COUNTRIES = [
  { name: { common: "India", official: "Republic of India" }, cca3: "IND", flags: { png: "https://flagcdn.com/w320/in.png" }, capital: ["New Delhi"], population: 1380004385, currencies: { INR: { name: "Indian rupee", symbol: "₹" } }, languages: { hin: "Hindi", eng: "English" }, region: "Asia", subregion: "Southern Asia", area: 3287590, latlng: [20.0, 77.0] },
  { name: { common: "Japan", official: "Japan" }, cca3: "JPN", flags: { png: "https://flagcdn.com/w320/jp.png" }, capital: ["Tokyo"], population: 125836021, currencies: { JPY: { name: "Japanese yen", symbol: "¥" } }, languages: { jpn: "Japanese" }, region: "Asia", subregion: "Eastern Asia", area: 377975, latlng: [36.0, 138.0] },
  { name: { common: "France", official: "French Republic" }, cca3: "FRA", flags: { png: "https://flagcdn.com/w320/fr.png" }, capital: ["Paris"], population: 67391582, currencies: { EUR: { name: "Euro", symbol: "€" } }, languages: { fra: "French" }, region: "Europe", subregion: "Western Europe", area: 643801, latlng: [46.0, 2.0] },
  { name: { common: "Brazil", official: "Federative Republic of Brazil" }, cca3: "BRA", flags: { png: "https://flagcdn.com/w320/br.png" }, capital: ["Brasília"], population: 212559417, currencies: { BRL: { name: "Brazilian real", symbol: "R$" } }, languages: { por: "Portuguese" }, region: "Americas", subregion: "South America", area: 8515767, latlng: [-10.0, -55.0] },
  { name: { common: "Egypt", official: "Arab Republic of Egypt" }, cca3: "EGY", flags: { png: "https://flagcdn.com/w320/eg.png" }, capital: ["Cairo"], population: 102334403, currencies: { EGP: { name: "Egyptian pound", symbol: "E£" } }, languages: { ara: "Arabic" }, region: "Africa", subregion: "Northern Africa", area: 1002450, latlng: [27.0, 30.0] },
  { name: { common: "Italy", official: "Italian Republic" }, cca3: "ITA", flags: { png: "https://flagcdn.com/w320/it.png" }, capital: ["Rome"], population: 59554023, currencies: { EUR: { name: "Euro", symbol: "€" } }, languages: { ita: "Italian" }, region: "Europe", subregion: "Southern Europe", area: 301340, latlng: [42.8, 12.56] },
  { name: { common: "United States", official: "United States of America" }, cca3: "USA", flags: { png: "https://flagcdn.com/w320/us.png" }, capital: ["Washington, D.C."], population: 331002651, currencies: { USD: { name: "United States dollar", symbol: "$" } }, languages: { eng: "English" }, region: "Americas", subregion: "North America", area: 9372610, latlng: [38.0, -97.0] },
  { name: { common: "Australia", official: "Commonwealth of Australia" }, cca3: "AUS", flags: { png: "https://flagcdn.com/w320/au.png" }, capital: ["Canberra"], population: 25687041, currencies: { AUD: { name: "Australian dollar", symbol: "$" } }, languages: { eng: "English" }, region: "Oceania", subregion: "Australia and New Zealand", area: 7692024, latlng: [-27.0, 133.0] }
];

export const countryService = {
  /**
   * Fetches the list of all countries for autocomplete and exploration.
   * Returns a minimal list of fields: name, cca3, flag, region.
   */
  async getAllCountries() {
    if (cachedCountries.length > 0) {
      return cachedCountries;
    }

    try {
      // Fetch list with only needed fields to keep payload light
      const response = await axios.get(`${BASE_URL}/all?fields=name,cca3,flags,capital,population,region,latlng`);
      
      // Sort countries alphabetically by common name
      const sorted = response.data.sort((a, b) => 
        a.name.common.localeCompare(b.name.common)
      );
      
      cachedCountries = sorted;
      return cachedCountries;
    } catch (error) {
      console.warn("REST Countries API failed, using local offline countries list", error);
      // fallback
      cachedCountries = OFFLINE_COUNTRIES;
      return cachedCountries;
    }
  },

  /**
   * Fetches detailed data for a specific country by CCA3 (e.g. "IND")
   */
  async getCountryByCode(code) {
    if (!code) return null;
    const cleanCode = code.toUpperCase();
    
    if (cleanCode.startsWith('DYNAMIC_')) {
      const parsedName = cleanCode.substring(8);
      return this.generateDynamicCountry(parsedName);
    }
    
    try {
      const response = await axios.get(`${BASE_URL}/alpha/${cleanCode}`);
      if (response.data) {
        const data = Array.isArray(response.data) ? response.data[0] : response.data;
        return this.formatCountryData(data);
      }
      return null;
    } catch (error) {
      console.warn(`Failed to fetch country ${cleanCode} from API. Checking cache...`, error);
      // Fallback: search in offline cache
      const cached = cachedCountries.find(c => c.cca3 === cleanCode) || OFFLINE_COUNTRIES.find(c => c.cca3 === cleanCode);
      if (cached) {
        return this.formatCountryData(cached);
      }
      
      // If code doesn't exist anywhere, dynamically generate it!
      return this.generateDynamicCountry(cleanCode);
    }
  },

  /**
   * Fetches detailed data for a country by name
   */
  async getCountryByName(name) {
    if (!name) return null;
    try {
      const response = await axios.get(`${BASE_URL}/name/${encodeURIComponent(name)}`);
      if (response.data && response.data.length > 0) {
        return this.formatCountryData(response.data[0]);
      }
      return null;
    } catch (error) {
      console.warn(`Failed to fetch country ${name} by name. Searching in cache...`, error);
      const searchName = name.toLowerCase();
      const cached = cachedCountries.find(c => c.name.common.toLowerCase() === searchName) ||
                     OFFLINE_COUNTRIES.find(c => c.name.common.toLowerCase() === searchName);
      if (cached) {
        return this.formatCountryData(cached);
      }
      
      // If name doesn't exist anywhere, dynamically generate it!
      return this.generateDynamicCountry(name);
    }
  },

  /**
   * Generates a fully featured dynamic mock country profile for any name
   */
  generateDynamicCountry(name) {
    // Decode name and make it title case
    const cleanName = decodeURIComponent(name).replace(/_/g, ' ').replace(/-/g, ' ');
    // Capitalize words
    const countryName = cleanName.replace(/\b\w/g, c => c.toUpperCase());
    
    // Hash-based properties
    let charSum = 0;
    for (let i = 0; i < countryName.length; i++) {
      charSum += countryName.charCodeAt(i);
    }
    
    const population = (charSum * 12345) % 150000000 + 350000;
    const area = (charSum * 678) % 2500000 + 5000;
    const lat = (charSum % 120) - 60; // range -60 to 60
    const lng = (charSum % 240) - 120; // range -120 to 120
    
    const regions = ["Europe", "Asia", "Americas", "Africa", "Oceania"];
    const subregions = {
      Europe: "Western Europe",
      Asia: "Southern Asia",
      Americas: "South America",
      Africa: "Eastern Africa",
      Oceania: "Polynesia"
    };
    const region = regions[charSum % regions.length];
    
    // DiceBear Identicon gives a beautiful abstract geometric flag that looks like a country flag!
    const flagUrl = `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(countryName)}`;
    const formattedCode = `DYNAMIC_${countryName.replace(/\s+/g, '_').toUpperCase()}`;
    
    return {
      code: formattedCode,
      name: countryName,
      officialName: `Republic of ${countryName}`,
      flag: flagUrl,
      capital: `${countryName} Capital`,
      population: population,
      currency: `${countryName} Dollar (${countryName.substring(0,2).toUpperCase()}D)`,
      languages: "English, Local Languages",
      region: region,
      subregion: subregions[region],
      area: area,
      latlng: [lat, lng],
      timezones: `UTC+${(charSum % 12) + 1}`
    };
  },

  /**
   * Formats the raw country payload into structured details
   */
  formatCountryData(raw) {
    // Currencies formatting
    let currencyName = 'N/A';
    let currencySymbol = '';
    if (raw.currencies) {
      const currencyKey = Object.keys(raw.currencies)[0];
      if (currencyKey) {
        currencyName = raw.currencies[currencyKey].name || currencyKey;
        currencySymbol = raw.currencies[currencyKey].symbol || '';
      }
    }

    // Languages formatting
    let languages = [];
    if (raw.languages) {
      languages = Object.values(raw.languages);
    }

    return {
      code: raw.cca3,
      name: raw.name?.common || 'Unknown',
      officialName: raw.name?.official || 'Unknown',
      flag: raw.flags?.png || raw.flags?.svg || '🌍',
      capital: raw.capital ? raw.capital[0] : 'N/A',
      population: raw.population || 0,
      currency: `${currencyName} (${currencySymbol || 'N/A'})`,
      languages: languages.length > 0 ? languages.join(', ') : 'N/A',
      region: raw.region || 'N/A',
      subregion: raw.subregion || 'N/A',
      area: raw.area || 0,
      latlng: raw.latlng || [0, 0],
      timezones: raw.timezones ? raw.timezones.join(', ') : 'UTC'
    };
  }
};

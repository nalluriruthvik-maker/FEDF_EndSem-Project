// GlobeTrek AI Weather API Service using Open-Meteo
import axios from 'axios';

// WMO weather code mapping to human-readable condition and emoji/icon indicators
const WEATHER_CODE_MAP = {
  0: { condition: "Clear Sky", icon: "☀️", isRain: false, isSnow: false, isCloudy: false },
  1: { condition: "Mainly Clear", icon: "🌤️", isRain: false, isSnow: false, isCloudy: true },
  2: { condition: "Partly Cloudy", icon: "⛅", isRain: false, isSnow: false, isCloudy: true },
  3: { condition: "Overcast", icon: "☁️", isRain: false, isSnow: false, isCloudy: true },
  45: { condition: "Foggy", icon: "🌫️", isRain: false, isSnow: false, isCloudy: true },
  48: { condition: "Depositing Rime Fog", icon: "🌫️", isRain: false, isSnow: false, isCloudy: true },
  51: { condition: "Light Drizzle", icon: "🌧️", isRain: true, isSnow: false, isCloudy: true },
  53: { condition: "Moderate Drizzle", icon: "🌧️", isRain: true, isSnow: false, isCloudy: true },
  55: { condition: "Dense Drizzle", icon: "🌧️", isRain: true, isSnow: false, isCloudy: true },
  61: { condition: "Slight Rain", icon: "🌧️", isRain: true, isSnow: false, isCloudy: true },
  63: { condition: "Moderate Rain", icon: "🌧️", isRain: true, isSnow: false, isCloudy: true },
  65: { condition: "Heavy Rain", icon: "🌧️", isRain: true, isSnow: false, isCloudy: true },
  71: { condition: "Slight Snowfall", icon: "❄️", isRain: false, isSnow: true, isCloudy: true },
  73: { condition: "Moderate Snowfall", icon: "❄️", isRain: false, isSnow: true, isCloudy: true },
  75: { condition: "Heavy Snowfall", icon: "❄️", isRain: false, isSnow: true, isCloudy: true },
  77: { condition: "Snow Grains", icon: "❄️", isRain: false, isSnow: true, isCloudy: true },
  80: { condition: "Slight Rain Showers", icon: "🌦️", isRain: true, isSnow: false, isCloudy: true },
  81: { condition: "Moderate Rain Showers", icon: "🌦️", isRain: true, isSnow: false, isCloudy: true },
  82: { condition: "Violent Rain Showers", icon: "🌦️", isRain: true, isSnow: false, isCloudy: true },
  85: { condition: "Slight Snow Showers", icon: "🌨️", isRain: false, isSnow: true, isCloudy: true },
  86: { condition: "Heavy Snow Showers", icon: "🌨️", isRain: false, isSnow: true, isCloudy: true },
  95: { condition: "Thunderstorm", icon: "⛈️", isRain: true, isSnow: false, isCloudy: true },
  96: { condition: "Thunderstorm with Slight Hail", icon: "⛈️", isRain: true, isSnow: false, isCloudy: true },
  99: { condition: "Thunderstorm with Heavy Hail", icon: "⛈️", isRain: true, isSnow: false, isCloudy: true }
};

export const weatherService = {
  /**
   * Fetches weather information from Open-Meteo for a given latitude and longitude.
   */
  async getWeather(latitude, longitude) {
    if (latitude === undefined || longitude === undefined) {
      return this.getMockWeather();
    }

    try {
      // Fetch current weather variables
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
      const response = await axios.get(url);
      
      if (response.data && response.data.current) {
        const cur = response.data.current;
        const code = cur.weather_code;
        const mapped = WEATHER_CODE_MAP[code] || { condition: "Moderate Weather", icon: "⛅" };
        
        return {
          temperature: Math.round(cur.temperature_2m),
          humidity: Math.round(cur.relative_humidity_2m),
          windSpeed: Math.round(cur.wind_speed_10m),
          condition: mapped.condition,
          icon: mapped.icon,
          code: code
        };
      }
      
      return this.getMockWeather();
    } catch (error) {
      console.warn("Failed to fetch live weather from Open-Meteo API. Using mock weather.", error);
      return this.getMockWeather(latitude);
    }
  },

  /**
   * Generates highly realistic mock weather based on latitude to act as a fallback.
   */
  getMockWeather(lat = 20) {
    // Generate temperature based roughly on latitude (equator is hot, poles are cold)
    const baseTemp = 30 - Math.abs(lat) * 0.4; // rough temperature range
    const variation = Math.sin(Date.now() / 10000) * 5; // dynamic variation over time
    const temperature = Math.round(Math.max(-10, Math.min(42, baseTemp + variation)));
    
    // Determine condition based on temperature and latitude
    let condition = "Partly Cloudy";
    let icon = "⛅";
    let code = 2;
    let humidity = 60;
    let windSpeed = 12;

    if (temperature > 30) {
      condition = "Hot & Sunny";
      icon = "☀️";
      code = 0;
      humidity = 40;
    } else if (temperature < 5) {
      condition = "Cold & Snowy";
      icon = "❄️";
      code = 73;
      humidity = 85;
    } else if (Math.abs(lat) % 2 === 0) {
      condition = "Clear Sky";
      icon = "☀️";
      code = 0;
      humidity = 50;
    } else if (Math.abs(lat) % 3 === 0) {
      condition = "Overcast Rain";
      icon = "🌧️";
      code = 63;
      humidity = 90;
      windSpeed = 22;
    }

    return {
      temperature,
      humidity,
      windSpeed,
      condition,
      icon,
      code
    };
  }
};
export default weatherService;

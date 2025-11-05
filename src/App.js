// src/App.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [forecast, setForecast] = useState(null);
  const API_KEY = '85698fce81f047bda2a130349240903';

  useEffect(() => {
    // Fetch weather forecast for the user's current location
    const fetchForecast = async () => {
      try {
        // Get user's current location coordinates
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords;
          const location = `${latitude},${longitude}`;

          // Fetch weather forecast using API
          const response = await axios.get(`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${location}&days=5`);
          setForecast(response.data);
        });
      } catch (error) {
        console.error('Error fetching weather forecast:', error);
      }
    };

    fetchForecast();
  }, []);

  return (
    <div>
      <h1>5-Day Weather Forecast</h1>
      {forecast && (
        <div>
          <h2>{forecast.location.name}, {forecast.location.country}</h2>
          <ul>
            {forecast.forecast.forecastday.map((day, index) => (
              <li key={index}>
                <h3>{day.date}</h3>
                <p>Temperature: {day.day.avgtemp_c}°C</p>
                <p>Condition: {day.day.condition.text}</p>
                <img src={day.day.condition.icon} alt="weather-icon" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;

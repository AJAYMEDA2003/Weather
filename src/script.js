document.addEventListener('DOMContentLoaded', () => {
    const API_KEY = '85698fce81f047bda2a130349240903';
    const weatherDataContainer = document.getElementById('weatherData');
    const searchBtn = document.getElementById('searchBtn');
    const locationBtn = document.getElementById('locationBtn');

    searchBtn.addEventListener('click', () => {
        const cityInput = document.getElementById('cityInput').value;
        if (cityInput) {
            getWeatherData(cityInput);
        } else {
            alert('Please enter a city name');
        }
    });

    locationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const { latitude, longitude } = position.coords;
                getWeatherDataByCoordinates(latitude, longitude);
            });
        } else {
            alert('Geolocation is not supported by this browser.');
        }
    });

    const getWeatherData = (city) => {
        const apiUrl = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=5`;
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => displayWeatherData(data))
            .catch(error => console.error('Error fetching weather data:', error));
    };

    const getWeatherDataByCoordinates = (latitude, longitude) => {
        const apiUrl = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${latitude},${longitude}&days=5`;
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => displayWeatherData(data))
            .catch(error => console.error('Error fetching weather data:', error));
    };

    const displayWeatherData = (data) => {
        weatherDataContainer.innerHTML = ''; // Clear previous data
        const forecast = data.forecast.forecastday;
        forecast.forEach(day => {
            const date = new Date(day.date);
            const weatherCard = document.createElement('div');
            weatherCard.classList.add('weather-card');
            weatherCard.innerHTML = `
                <h2>${date.toDateString()}</h2>
                <img src="${day.day.condition.icon}" alt="Weather icon">
                <p>Temperature: ${day.day.avgtemp_c}°C</p>
                <p>Condition: ${day.day.condition.text}</p>
            `;
            weatherDataContainer.appendChild(weatherCard);
        });
    };
});

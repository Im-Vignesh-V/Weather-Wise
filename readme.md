# Weather Forecast App

A modern and responsive weather application built using HTML, CSS, and JavaScript that provides real-time weather information and a 5-day forecast using the OpenWeather API.

The application allows users to:

- Search weather by city name
- Get weather using current location
- View 5-day weather forecast
- Toggle between Celsius and Fahrenheit
- Access recent searches stored in localStorage
- Experience dynamic UI changes based on weather conditions

---

## Features

### Current Weather Information

Displays:

- City name
- Country
- Current temperature
- Feels like temperature
- Humidity
- Wind speed
- Atmospheric pressure
- Weather condition
- Current date

---

### Current Location Support

Uses the browser Geolocation API to fetch weather data based on the user's current location.

---

### Temperature Unit Toggle

Users can switch between:

- Celsius (°C)
- Fahrenheit (°F)

Temperature conversion is handled locally using JavaScript for faster performance and reduced API calls.

---

### Recent Searches

- Stores recent city searches using localStorage
- Prevents duplicate entries
- Displays recent searches in a dropdown menu
- Allows quick weather access by clicking previous searches

---

### 5-Day Weather Forecast

Displays:

- Day and date
- Forecast temperature
- Weather condition

Forecast data is filtered from 3-hour interval API responses provided by OpenWeather.

---

### Dynamic Weather UI

The application's background and weather image change dynamically based on the current weather condition:

- Clear
- Clouds
- Rain

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- Local Storage API
- Geolocation API
- OpenWeather API

---

## APIs Used

### Current Weather API

https://api.openweathermap.org/data/2.5/weather
https://api.openweathermap.org/data/2.5/forecast

weather-app/
│
├── index.html
├── style.css
├── script.js
│
└── src/
└── img/
├── ClearSky.jpg
├── Clouds.jpg
└── Rain.jpg

## Author

Developed by Vignesh.

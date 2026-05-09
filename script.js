// Search bar functionality
let currentTemp = 0;
let feelsLikeTemp = 0;
let isCelsius = true;
let KEY = "18bde913dd3fe50bf4c2465b5d2fa7ae";
let maxContent = 3;
let html = document.querySelector("html");
let input = document.querySelector("#search-city-input");
let searchButton = document.querySelector(".search-city-button");
let recentDropdown = document.querySelector(".recent-searches-content");
let city = document.querySelector(".city-name");
let country = document.querySelector(".city-country");
let mainTemperature = document.querySelector(".temperature-info");
let currentDate = document.querySelector(".day-date");
let weatherCondition = document.querySelector(".weather-info");
let feelsLike = document.querySelector(".feels-like");
let humidity = document.querySelector(".humidity");
let windSpeed = document.querySelector(".wind-speed");
let pressure = document.querySelector(".pressure");
let weatherConditionImage = document.querySelector("#weather-condition-image");
let fiveDayWeatherContainer = document.querySelector(".s-3-info-grid");

let tempToggleButton = document.querySelector(".temperature-toggle");
document.addEventListener("DOMContentLoaded", () => {
  renderSearches();
});

// function to Enable or disable buttons
input.addEventListener("input", () => {
  searchButton.disabled = input.value.trim() === "";
});

let cityName;

// function to extract data when clicked search
searchButton.addEventListener("click", async () => {
  cityName = input.value.trim();

  await fetchData(cityName);
  await getForecast(cityName);
  clearInput();
});
// fetchData() function
async function fetchData(city) {
  try {
    let rawData = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${KEY}&units=metric`,
    );

    if (!rawData.ok) {
      clearInput();
      throw new Error("Enter a valid city name..!");
    }

    let data = await rawData.json();
    updateData(data);
    saveToStorage(data.name);
  } catch (err) {
    console.log(err.message);
    return;
  }
}

// function to update data in UI
function updateData(data) {
  city.textContent = data.name;

  country.textContent = data.sys.country;

  let dayDate = createDate(data);
  currentDate.textContent = dayDate;

  currentTemp = data.main.temp;
  weatherCondition.textContent = data.weather[0].main;
  updateWeatherImage(data.weather[0].main);
  feelsLikeTemp = data.main.feels_like;
  tempToggle();
  humidity.textContent = `${data.main.humidity} %`;

  windSpeed.textContent = `${data.wind.speed} m/s`;

  pressure.textContent = `${data.main.pressure} hPa`;
}

// function to update the image based on weather condition
function updateWeatherImage(data) {
  if (data == "Clouds") {
    weatherConditionImage.setAttribute("src", "./src/img/Clouds.jpg");
    html.classList.remove("clear");
    html.classList.remove("rain");
    html.classList.remove("primary");
    html.classList.add("cloud");
  } else if (data == "Clear") {
    weatherConditionImage.setAttribute("src", "./src/img/ClearSky.jpg");
    html.classList.add("clear");
    html.classList.remove("rain");
    html.classList.remove("primary");
    html.classList.remove("cloud");
  } else if (data == "Rain") {
    weatherConditionImage.setAttribute("src", "./src/img/Rain.jpg");
    html.classList.remove("clear");
    html.classList.add("rain");
    html.classList.remove("primary");
    html.classList.remove("cloud");
  }
}

// function to get formatted date from API object
function createDate(data) {
  let date = new Date(data.dt * 1000);
  let formattedDate = date.toLocaleString("en-in", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return formattedDate;
}

// function to clear input value
function clearInput() {
  input.value = "";
  searchButton.disabled = true;
}

// Current Location logic
let currentLocationButton = document.querySelector(".current-location-button");

currentLocationButton.addEventListener("click", () => {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      let lon = position.coords.longitude;
      let lat = position.coords.latitude;

      fetchLocation(lon, lat);
    },
    (error) => {
      console.log(error.message);
    },
  );
});

// fetch location using longitute and latitude
async function fetchLocation(lon, lat) {
  let rawData = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${KEY}&units=metric`,
  );

  currentLocation = await rawData.json();
  await getForecast(currentLocation.name);
  updateData(currentLocation);
}

// Recent searches functionality
let recentSearchButton = document.querySelector(".recent-searches-dropdown");

recentSearchButton.addEventListener("click", () => {
  recentSearchButton.classList.toggle("active");
});

// Function to store cityName in localStorage
function saveToStorage(city) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  searches = searches.filter((item) => {
    return item.toLowerCase() !== city.toLowerCase();
  });
  searches.unshift(city);

  if (searches.length > maxContent) {
    searches.pop();
  }

  localStorage.setItem("searches", JSON.stringify(searches));
  renderSearches();
}

// function to render searches from local storage
function renderSearches() {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  recentDropdown.innerHTML = "";

  searches.forEach((element) => {
    let p = document.createElement("p");
    p.classList.add("recent-search");
    p.textContent = element;
    recentDropdown.appendChild(p);
  });
}

// get city temp from recent searches
recentDropdown.addEventListener("click", async (e) => {
  if (e.target.classList.contains("recent-search")) {
    let city = e.target.textContent;
    await fetchData(city);
    await getForecast(city);
  }
});

// function to convert Celsius to farenheit

function tempToggle() {
  if (isCelsius) {
    mainTemperature.textContent = `${currentTemp} °C`;
    feelsLike.textContent = `${feelsLikeTemp} °C`;
  } else {
    let tempInFareheit = Math.round((currentTemp * 9) / 5 + 32);
    let feelsLikeTempInF = Math.round((feelsLikeTemp * 9) / 5 + 32);
    mainTemperature.textContent = `${tempInFareheit} °F`;
    feelsLike.textContent = `${feelsLikeTempInF} °F`;
  }
}

tempToggleButton.addEventListener("click", () => {
  isCelsius = !isCelsius;
  tempToggle();
});

// 5 day weather Forecast

async function getForecast(city) {
  console.log(city);
  try {
    let rawData = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${KEY}&units=metric`,
    );

    let data = await rawData.json();
    let fiveDayWeather = fiveDayForecast(data);
  } catch (err) {
    console.log(err.message);
  }
}

function fiveDayForecast(data) {
  fiveDayWeatherContainer.innerHTML = "";
  console.log(data);
  let fiveDayData = data.list.filter((item) => {
    return item.dt_txt.includes("12:00:00");
  });
  console.log(fiveDayData);
  fiveDayData.forEach((day) => {
    let date = new Date(day.dt * 1000);

    let formattedDate = date.toLocaleDateString("en-IN", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

    let mainTemp = day.main.temp;
    let windSpeed = day.wind.speed;
    let humidity = day.main.humidity;

    fiveDayWeatherContainer.innerHTML += `
    <div class="s-3-info-grid-item">
                    <div class="s-3-grid-item-header-container">
                        <p class="s-3-grid-item-header">${formattedDate}</p>
                    </div>

                    <div class="s-3-grid-item-info-container">
                        <div class="s-3-grid-item-info-div">
                            <div class="s-3-grid-item-icon-div">
                                <i class="fa-solid fa-temperature-full"></i>
                            </div>
                            <div class="s-3-grid-item-single-info-container">
                                <div class="s-3-grid-item-single-info-header-div">
                                    <p class="s-3-grid-item-single-info-header">Temperature</p>
                                </div>
                                <div class="s-3-grid-item-single-info-div">
                                    <p class="s-3-grid-item-single-info">${mainTemp}°C</p>
                                </div>
                            </div>

                        </div>
                        <div class="s-3-grid-item-info-div">
                            <div class="s-3-grid-item-icon-div">
                                <i class="fa-solid fa-wind"></i>
                            </div>
                            <div class="s-3-grid-item-single-info-container">
                                <div class="s-3-grid-item-single-info-header-div">
                                    <p class="s-3-grid-item-single-info-header">Wind Speed</p>
                                </div>
                                <div class="s-3-grid-item-single-info-div">
                                    <p class="s-3-grid-item-single-info">${windSpeed} m/s</p>
                                </div>
                            </div>

                        </div>
                        <div class="s-3-grid-item-info-div">
                            <div class="s-3-grid-item-icon-div">
                                <i class="fa-solid fa-droplet"></i>
                            </div>
                            <div class="s-3-grid-item-single-info-container">
                                <div class="s-3-grid-item-single-info-header-div">
                                    <p class="s-3-grid-item-single-info-header">Humidity</p>
                                </div>
                                <div class="s-3-grid-item-single-info-div">
                                    <p class="s-3-grid-item-single-info">${humidity}%</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
    `;
  });
}

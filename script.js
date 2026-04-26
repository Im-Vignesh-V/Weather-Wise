let KEY = "18bde913dd3fe50bf4c2465b5d2fa7ae";
let maxContent = 3;
// Search bar functionality

let input = document.querySelector("#search-city-input");
let searchButton = document.querySelector(".search-city-button");
let recentDropdown = document.querySelector(".recent-searches-content");

document.addEventListener("DOMContentLoaded", () => {
  renderSearches();
});

// function to Enable or disable buttons
input.addEventListener("input", () => {
  searchButton.disabled = input.value.trim() === "";
});

// function to extract data when clicked search
searchButton.addEventListener("click", async () => {
  let cityName = input.value.trim();

  await fetchData(cityName);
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
  }
}

// function to update data in UI
function updateData(data) {
  console.log(data);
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
  }
});

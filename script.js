let KEY = "18bde913dd3fe50bf4c2465b5d2fa7ae";

// Search bar functionality

let input = document.querySelector("#search-city-input");
let searchButton = document.querySelector(".search-city-button");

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

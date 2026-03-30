const apiKey = "87cfc5fc83934b4295e53715260903";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusEl = document.getElementById("status");
const body = document.getElementById("body");

const setStatus = (text) => {
  statusEl.textContent = text;
};

const setWeatherClass = (weather) => {
  body.classList.remove("clear", "clouds", "rain", "snow", "thunderstorm");

  if (weather.includes("cloud")) {
    body.classList.add("clouds");
  } else if (weather.includes("rain") || weather.includes("drizzle")) {
    body.classList.add("rain");
  } else if (weather.includes("snow") || weather.includes("ice")) {
    body.classList.add("snow");
  } else if (weather.includes("thunder") || weather.includes("storm")) {
    body.classList.add("thunderstorm");
  } else {
    body.classList.add("clear");
  }
};

const renderWeather = (data) => {
  const weather = data.current.condition.text.toLowerCase();

  document.getElementById("city").textContent = data.location.name;
  document.getElementById("temp").textContent = `${data.current.temp_c} °C`;
  document.getElementById("desc").textContent = data.current.condition.text;
  document.getElementById("humidity").textContent = `${data.current.humidity}%`;
  document.getElementById("wind").textContent = `${data.current.wind_kph} km/h`;
  document.getElementById("icon").src = `https:${data.current.condition.icon}`;

  setWeatherClass(weather);
};

const getWeather = async () => {
  const city = cityInput.value.trim();

  if (!city) {
    setStatus("Please type a city name.");
    return;
  }

  setStatus("Fetching latest weather...");

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
    city
  )}&aqi=no`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      setStatus("City not found. Try another name.");
      return;
    }

    renderWeather(data);
    setStatus(`Updated just now for ${data.location.name}.`);
  } catch (error) {
    setStatus("Network error. Please try again.");
  }
};

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});

const apiKey = "YOUR_API_KEY_HERE";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const humidity = document.getElementById("humidity");
const weatherBox = document.getElementById("weatherBox");
const weatherIcon = document.getElementById("weatherIcon");

// Click event
searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) return alert("Enter city");

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.cod != 200) {
      alert("City not found");
      return;
    }

    // Update UI
    cityName.textContent = data.name;
    temp.textContent = `${data.main.temp}°C`;
    desc.textContent = data.weather[0].main;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;

    const condition = data.weather[0].main.toLowerCase();

    // Change icon + background
    document.body.className = ""; // reset

    if (condition.includes("clear")) {
      weatherIcon.className = "fa-solid fa-sun";
      document.body.classList.add("clear");
    } 
    else if (condition.includes("cloud")) {
      weatherIcon.className = "fa-solid fa-cloud";
      document.body.classList.add("clouds");
    } 
    else if (condition.includes("rain")) {
      weatherIcon.className = "fa-solid fa-cloud-rain";
      document.body.classList.add("rain");
    } 
    else {
      weatherIcon.className = "fa-solid fa-smog";
      document.body.classList.add("haze");
    }

    weatherBox.classList.remove("hidden");

  } catch (err) {
    console.error(err);
    alert("Error fetching weather");
  }
}
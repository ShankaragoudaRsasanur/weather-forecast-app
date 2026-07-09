const apiKey = "81e4f037f67867a6775b194124f80620";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const voiceBtn = document.getElementById("voiceBtn");
const locationBtn = document.getElementById("locationBtn");
const errorMessage = document.getElementById("errorMessage");
const cityName = document.getElementById("cityName");
const updatedTime = document.getElementById("updatedTime");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weatherDescription");
const weatherAdvice = document.getElementById("weatherAdvice");
const weatherIcon = document.getElementById("weatherIcon");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        if (data.cod != 200) {
    errorMessage.classList.remove("hidden");
    return;
}
        errorMessage.classList.add("hidden");
        cityName.textContent = data.name;
        updatedTime.textContent =
    "Last updated: " + new Date().toLocaleTimeString();
        temperature.textContent =
        Math.round(data.main.temp) + "°C";

        weatherDescription.textContent =
            data.weather[0].description;
            const weatherCondition =
    data.weather[0].main;
    const currentTemperature =data.main.temp;
    const iconCode = data.weather[0].icon;
             let advice = [];

// Weather advice
if (weatherCondition === "Rain" || weatherCondition === "Drizzle") {

    advice.push("🌧️ Rain is expected. Carry an umbrella.");

}
else if (weatherCondition === "Thunderstorm") {

    advice.push("⛈️ Thunderstorms expected. Stay indoors.");

}
else if (weatherCondition === "Clear") {

    advice.push("☀️ Clear weather. A good day for outdoor activities.");

}
else if (weatherCondition === "Clouds") {

    advice.push("☁️ Cloudy weather today. Enjoy your day.");

}

// Temperature advice
if (currentTemperature > 35) {

    advice.push("🥵 High temperature. Drink plenty of water.");

}
else if (currentTemperature < 15) {

    advice.push("🧥 Cold weather. Wear warm clothes.");

}
else {

    advice.push("🌡️ Comfortable temperature for daily activities.");

}

// Humidity advice
if (data.main.humidity > 70) {

    advice.push("💧 High humidity. Stay hydrated.");

}
else {

    advice.push("💧 Humidity level is comfortable.");

}

// Show all advice
weatherAdvice.innerHTML = advice
    .map(function (message) {

        return `<p class="mb-2">${message}</p>`;

    })
    .join("");

        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;                
        humidity.textContent = data.main.humidity + "%";

       wind.textContent =(data.wind.speed * 3.6).toFixed(1) + " km/h";
        pressure.textContent = data.main.pressure + " hPa";
        visibility.textContent = data.visibility / 1000 + " km";
        const sunriseTime = new Date(
    data.sys.sunrise * 1000
);

const sunsetTime = new Date(
    data.sys.sunset * 1000
);

sunrise.textContent =
    sunriseTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

sunset.textContent =
    sunsetTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
        getFiveDayForecast(city);
        getHourlyForecast(city);

    }
  catch (error) {
  console.log(error);

    }

}

searchBtn.addEventListener("click", function () {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }
    getWeather(city);
});
getWeather("Bengaluru");
async function getFiveDayForecast(city) {
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(forecastUrl);
    const data = await response.json();
    const forecastContainer = document.getElementById("fiveDayForecast");
    forecastContainer.innerHTML = "";
    const dailyForecast = data.list.filter(function (item) {
        return item.dt_txt.includes("12:00:00");

    });

    dailyForecast.forEach(function (day) {
     const date = new Date(day.dt_txt);
     const dayName = date.toLocaleDateString("en-US", {weekday: "long"});
     const iconCode = day.weather[0].icon;
    forecastContainer.innerHTML += `
    <div class="bg-slate-800 p-7 rounded-xl text-center">
    <h3 class="font-bold">${dayName}</h3>
    <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png"  class="w-20 mx-auto">
      <p class="text-xl font-bold"> ${Math.round(day.main.temp)}°C </p>
       <p class="text-gray-400 capitalize mt-2">${day.weather[0].description}</p>
   </div>
         `;
   });

}
async function getHourlyForecast(city) {
    const hourlyUrl =`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(hourlyUrl);
    const data = await response.json();
    const hourlyContainer =document.getElementById("hourlyForecast");hourlyContainer.innerHTML = "";
    const nextSixForecasts = data.list.slice(0, 6);
    nextSixForecasts.forEach(function (hour) {
        const time = new Date(hour.dt_txt);
        const formattedTime = time.toLocaleTimeString("en-US", {hour: "numeric", minute: "2-digit"
        });
        const iconCode = hour.weather[0].icon;
        hourlyContainer.innerHTML += `
            <div class="bg-slate-800 p-6 rounded-xl text-center">
                <p class="font-semibold">${formattedTime}</p>
                <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png"class="w-20 mx-auto"  alt="Weather icon">
                <p class="text-xl font-bold"> ${Math.round(hour.main.temp)}°C </p>
                <p class="text-gray-400 capitalize mt-2"> ${hour.weather[0].description}</p>

            </div>

        `;

    });
}
cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        const city = cityInput.value.trim();
        if (city === "") { alert("Please enter a city name");
            return;
        }
        getWeather(city);
    }
});
locationBtn.addEventListener("click", function () {
    navigator.geolocation.getCurrentPosition(function (position) {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        getWeatherByLocation(latitude, longitude);

    });

});
async function getWeatherByLocation(latitude, longitude) {
    const url =`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    getWeather(data.name);

}
voiceBtn.addEventListener("click", function () {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
     alert("Voice search is not supported in this browser.");
        return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();
    voiceBtn.textContent = "🎙️";
    recognition.onresult = function (event) {
        const spokenCity = event.results[0][0].transcript;
        cityInput.value = spokenCity;
        getWeather(spokenCity);
        voiceBtn.textContent = "🎤";
    };
    recognition.onerror = function () {
    alert("Voice was not detected. Please try again.");
        voiceBtn.textContent = "🎤";
  };

});
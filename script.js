let cityInput = document.querySelector("#cityInput");
let searchForm = document.querySelector("#searchForm");
let cityName = document.querySelector("#cityName");
let temperature = document.querySelector("#temperature");
let weatherCondition = document.querySelector("#weatherCondition");
let humidity = document.querySelector("#humidity");
let windSpeed = document.querySelector("#windSpeed");
let loading = document.querySelector("#loading");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cityInput.value.trim() === "") {
    alert("Please enter a city name");
    loading.style.display = "none";

    return;
}

loading.style.display = "block";

    let city = encodeURIComponent(cityInput.value.trim());
    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&countryCode=NP`;


    fetch(url)
.then(function(response) {
    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    return response.json();
})
.then(function(data) {

if (!data.results || data.results.length === 0) {
    alert("City not found!");
    loading.style.display = "none";
    return;
}

    let latitude = data.results[0].latitude;
    let longitude = data.results[0].longitude;
    let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

              fetch(weatherUrl)
             .then(function(response) {
    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    return response.json();
})
              .then(function(weatherData){
                loading.style.display = "none";
     
                let temp = weatherData.current.temperature_2m;
                let humidityValue = weatherData.current.relative_humidity_2m;
                let wind = weatherData.current.wind_speed_10m;
                let code = weatherData.current.weather_code;

                temperature.textContent = temp + "°C";
                humidity.textContent = humidityValue + "%";
                windSpeed.textContent = wind + "km/h";
               weatherConditiondisplay(code);
                cityName.textContent = data.results[0].name;

              })
              .catch(function(error){
                console.log(error);
                loading.style.display = "none";
                weatherCondition.textContent = "Something went wrong. Please try again!";
              });
})
.catch(function(error) {
    console.log(error);
    loading.style.display = "none";
    weatherCondition.textContent = "Something went wrong. Please try again!";
});

});

function weatherConditiondisplay(code) {
     switch(code) {
    case 0:
        weatherCondition.textContent = "☀️ Clear Sky";
        break;

    case 1:
        weatherCondition.textContent = "🌤️ Mainly Clear";
        break;

    case 2:
        weatherCondition.textContent = "⛅ Partly Cloudy";
        break;

    case 3:
        weatherCondition.textContent = "☁️ Overcast";
        break;

    case 45:
    case 48:
        weatherCondition.textContent = "🌫️ Fog";
        break;

    case 51:
    case 53:
    case 55:
        weatherCondition.textContent = "🌦️ Drizzle";
        break;

    case 61:
    case 63:
    case 65:
    case 80:
    case 81:
    case 82:
        weatherCondition.textContent = "🌧️ Rain";
        break;

    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
        weatherCondition.textContent = "❄️ Snow";
        break;

    case 95:
    case 96:
    case 99:
        weatherCondition.textContent = "⛈️ Thunderstorm";
        break;

    default:
        weatherCondition.textContent = "🌡️ Unknown Condition";
}
}

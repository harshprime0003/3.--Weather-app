const apiKey = "792a51379e35e89f782faae59e63c3af";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weather_icon = document.querySelector(".weather-icon");
const weather = document.querySelector(".weather");



async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";

    }
    else {
        var data = await response.json();
        console.log(data)

        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";

        if (data.weather[0].main == "Clear") {
            weather_icon.src = "./images/logo.png"
        }
        else if (data.weather[0].main == "Clouds") {
            weather_icon.src = "./images/cloud.png"
        }
        else if (data.weather[0].main == "Rain") {
            weather_icon.src = "./images/rain.png"
        }
        else if (data.weather[0].main == "Drizzle") {
            weather_icon.src = "./images/drizzle.png"
        }
        else {
            weather_icon.src = "./images/moist.png"
        }
        document.querySelector(".error").style.display = "none";
    }
    searchBox.value=""


}



searchBtn.addEventListener('click', (e) => {
    if (searchBox.value == "") {
        alert("Enter the city name");
        weather.style.display = "none"
    }
    checkWeather(searchBox.value);
    weather.style.display = "block"
    
})
searchBox.addEventListener('keydown', (event) => {
    if (event.key == "Enter") {
        if (searchBox.value == "") {
            alert("Enter the city name");
            weather.style.display = "none"
        }
        checkWeather(searchBox.value);
        weather.style.display = "block"
    }


})



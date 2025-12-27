
// ===========Project 1==========
const counterLabel = document.getElementById('counterLabel');
const increaseBtn = document.getElementById('increaseBtn');
const resetBtn = document.getElementById('resetBtn');
const decreaseBtn = document.getElementById('decreaseBtn');

let count = 0;

increaseBtn.onclick =  function(){
    count++;
    counterLabel.textContent = count;
}
decreaseBtn.onclick =  function(){
    count--;
    counterLabel.textContent = count;
}

resetBtn.onclick =  function(){
    count = 0;
    counterLabel.textContent = count;
}

// ===========Project 2==========

const guessBtn =document.getElementById('guessBtn');

guessBtn.onclick = function(){
    document.getElementById("guessResult").innerHTML =
Math.floor(Math.random() * 60) + 1;
}

// ===========Project 3==========

const tempValue = document.getElementById("tempValue");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelcius = document.getElementById("toCelcius");
const tempResult = document.getElementById("tempResult");
function convertTemp(){
    if(toFahrenheit.checked){
        let temp;
        temp = Number(tempValue.value);
        temp = temp * 9 / 5 + 32;
        tempResult.textContent = temp.toFixed(1) + " F";
    }
    else if(toCelcius.checked){
        temp = Number(tempValue.value);
        temp = (temp - 32) * (5/9);
        tempResult.textContent = temp.toFixed(1) + " C"; 
    }else
    {
        tempResult.textContent = "seclect a unit!"
    }

}


// ===========Project 4==========

function digitalClock(){

const now = new Date();

let hrs = now.getHours().toString().padStart(2,"0");
let min = now.getMinutes().toString().padStart(2,"0");
let sec = now.getSeconds().toString().padStart(2,"0");

const timeString = `${hrs}:${min}:${sec}`;

document.getElementById("clock").textContent = timeString;
}

digitalClock();
setInterval(digitalClock, 1000);

// ===========Project 5==========

const swDisplay = document.getElementById("swDisplay");

let timer = 0;

let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

function startSW(){

if(!isRunning) {
    startTime = Date.now() - elapsedTime;
    timer = setInterval(updateSW, 10);
    isRunning = true;
}

}

function stopSW(){
    if(isRunning){
        clearInterval(timer);
        isRunning = false;
    }
}


function resetSW(){
        clearInterval(timer);
        elapsedTime = 0;
        isRunning = false;
        startTime = 0;
        swDisplay.textContent = "00:00:00:00";
}

function updateSW(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let miliseconds = Math.floor(elapsedTime % 1000 / 10);
    
    hours = String(hours).padStart(2,"0");
    minutes = String(minutes).padStart(2,"0");
    seconds = String(seconds).padStart(2,"0");
    miliseconds = String(miliseconds).padStart(2,"0");


    swDisplay.textContent = `${hours}:${minutes}:${seconds}:${miliseconds}`;


}

// ===========Project 6==========

const calDisplay = document.getElementById("calDisplay");

function appendToDisplay(input){
    calDisplay.value += input;
}

function clearDisplay(){
    calDisplay.value = '';
}

function calculate(){
    try{
calDisplay.value = eval(calDisplay.value);
    }
    catch(error){
        calDisplay.value = 'Invalid Input';
    }
    
}

// ==========Project 7==========


const slides = document.querySelectorAll(".slide");
        let currentSlide = 0;
        let slideInterval;
        let isPlaying = true;

        slides[currentSlide].classList.add('active');
        startSlider();

        function nextImg(){
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add("active");
        }

        function prevImg(){
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            slides[currentSlide].classList.add("active");
        }

        function startSlider() {
            slideInterval = setInterval(nextImg, 2500);
            isPlaying = true;
        }
        
        // ============Project 08==============

        const apiKey = '7821c2aac6f203ec9252be497334bc8a';
        const searchBtn = document.getElementById('search-btn');
        const cityInput = document.getElementById('city-input');

async function getWeatherData(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        alert(error.message);
    }
}

// Display weather data
function displayWeather(data) {
    document.getElementById('location').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
    document.getElementById('wind').textContent = `Wind: ${data.wind.speed} m/s`;
    
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById('weather-icon').innerHTML = `<img src="${iconUrl}" alt="Weather icon">`;
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    } else {
        alert('Please enter a city name');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
        }
    }
});


        
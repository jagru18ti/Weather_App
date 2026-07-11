const startBtn=document.querySelector(".start");
const searchIcon=document.querySelector("#searchIcon");
const inputField=document.querySelector("#inputfield");
const desc=document.querySelector("#desc");
const temp=document.querySelector("#temp");
const cityName=document.querySelector("#city");
const wind=document.querySelector("#windSpeed");
const humidity=document.querySelector("#humidityPercent");
const goHome=document.querySelector(".homebtn");
const icon=document.querySelector("#icon");

const mainbox1=document.querySelector(".mainbox1");
const mainbox2=document.querySelector(".mainbox2");
const mainbox3=document.querySelector(".mainbox3");

startBtn.addEventListener("click",()=>{
  mainbox1.classList.add("inactive");
  mainbox2.classList.remove("inactive");
});

function changeIcon(weatherMain){
  let icons={
    "Clouds":"clouds.png",
    "Clear":"clear.png",
    "Rain":"rain.png",
    "Drizzle":"drizzle.png",
    "Mist":"mist.png",
    "Snow":"snow.png",
    "Haze":"haze.png"
  };
   icon.src=icons[weatherMain]||"clear.png";
}

const url = "https://api.openweathermap.org/data/2.5/weather?";
const apikey="YOUR_API_KEY_HERE"; // Replace with your actual API key

async function getWeatherData(city){
  let finalUrl = `${url}q=${city}&appid=${apikey}`;
  let weatherData=await fetch(finalUrl).then(res=>res.json());
   console.log(weatherData);
    

   if (weatherData.cod=="404"){
    mainbox2.classList.add("inactive");
    mainbox3.classList.remove("inactive");
    desc.innerText= "Description";
    temp.innerText= "0°c";
    cityName.innerText= "New York";
    wind.innerText="0km/h";
    humidity.innerText= "0%";
    inputField.value = "";
     return;
   }
console.log(weatherData.weather[0].main);

desc.innerText=weatherData.weather[0].description;
temp.innerText=Math.round(weatherData.main.temp - 273.15)+"°C";
cityName.innerText=weatherData.name;
wind.innerText=weatherData.wind.speed+"km/h";
humidity.innerText=weatherData.main.humidity+"%";
inputField.value="";
icon.src="clear.png";
changeIcon(weatherData.weather[0].main);
}

searchIcon.addEventListener("click",()=>{
getWeatherData(inputField.value);
});

inputField.addEventListener("keypress",(event)=>{
  if (event.key==="Enter"){
    getWeatherData(inputField.value);
  }
})

goHome.addEventListener("click",()=>{
mainbox3.classList.add("inactive");
mainbox1.classList.remove("inactive");

});
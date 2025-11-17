let rowData = document.getElementById("rowData");
let locationInputUser = document.getElementById("locationInput");
let buttonSearch = document.getElementById("buttonSearch");
let countryName;
let windSpeed;
let localTime;
let conditionTextDay1;
let conditionTextDay2;
let conditionIconDay2;
let conditionIconDay1;
let conditionIconDay0;
let conditionTextDay0;
let averageTemp;
let weekday0;
let day0;
let month0;
let weekday1;
let weekday2;



// const MY_API_KEY = '882e40afbd8443b4b0e244457251411';
// const BASE_URL = 'http://api.weatherapi.com/v1';

async function Search(countryName) {
    let location = locationInputUser.value.trim();
    if (!location) { // empty string
        rowData.innerHTML = "";
        return;
    }

    let response1 = await fetch(`https://api.weatherapi.com/v1/search.json?key=882e40afbd8443b4b0e144457251411&q=${location}`)

    let data1 = await response1.json();
    if (data1.length > 0) countryName = data1[0].name;
    else { alert("City not found"); return; }


    console.log(countryName);
    weatherApi(countryName);
}


async function weatherApi(cityName) {


    //========================================

    let response2 = await fetch(`https://api.weatherapi.com/v1/current.json?key=882e40afbd8443b4b0e144457251411&q=${cityName}`)
    let data2 = await response2.json();

    windSpeed = data2.current.wind_kph;
    localTime = data2.location.localtime;


    //=======================================
    let response3 = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=882e40afbd8443b4b0e144457251411&q=${cityName}&days=3`)

    let data3 = await response3.json();

    let date0 = new Date(data3.forecast.forecastday[0].date);
    weekday0 = date0.toLocaleDateString("en-US", { weekday: "long" });
    day0 = date0.getDate();
    month0 = date0.toLocaleString("en-US", { month: "long" });
    let date1 = new Date(data3.forecast.forecastday[1].date);
    weekday1 = date1.toLocaleDateString("en-US", { weekday: "long" });

    let date2 = new Date(data3.forecast.forecastday[2].date);
    weekday2 = date2.toLocaleDateString("en-US", { weekday: "long" });


    averageTemp = data3.forecast.forecastday[0].day.avgtemp_c;

    conditionTextDay0 = data3.forecast.forecastday[0].day.condition.text;
    conditionTextDay1 = data3.forecast.forecastday[1].day.condition.text;
    conditionTextDay2 = data3.forecast.forecastday[2].day.condition.text;

    conditionIconDay0 = "https:" + data3.forecast.forecastday[0].day.condition.icon;
    conditionIconDay1 = "https:" + data3.forecast.forecastday[1].day.condition.icon;
    conditionIconDay2 = "https:" + data3.forecast.forecastday[2].day.condition.icon;

    maxTempday2 = data3.forecast.forecastday[1].day.maxtemp_c;
    minTempday2 = data3.forecast.forecastday[1].day.mintemp_c;

    maxTempday3 = data3.forecast.forecastday[2].day.maxtemp_c;
    minTempday3 = data3.forecast.forecastday[2].day.mintemp_c;

    countryName = data3.location.name; 

    // let foreCastDay = data3.forecast.forecastday

    console.log(data3);
    display()
}

// const day = new Date(localTime).getDay;
// console.log(day);



function display() {

    let cartona = ``;
    cartona += `<div class="col-md-4 g-lg-0">
                    <div id="forecast1" class="card">
                        <div class="card-header d-flex justify-content-between">
                            <p class="m-0 p-0">${weekday0}</p>
                            <p class="m-0 p-0">${day0}${month0}</p>
                        </div>
                        <div class="card-body">
                            <h5 class="country-name">${countryName}</h5>
                            <p class="country-weather">${averageTemp}°C <img class = "ps-5" src="${conditionIconDay0}" alt=""></p>
                            <span id="state-weather">${conditionTextDay0}</span>
                            <div class="card-footer d-flex">
                                <p><img src="./Images/icon-umberella@2x.png" alt=""> 20%</p>
                                <p><img src="./Images/icon-wind@2x.png" alt="">${windSpeed}</p>
                                <p><img src="./Images/icon-compass@2x.png" alt="">East</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 g-lg-0">
                    <div id="forecast2" class="card">
                        <div class="card-header">
                            <p class="m-0 p-0 text-center">${weekday1}</p>
                        </div>
                        <div class="card-body text-center">
                            <img class="py-4" src="${conditionIconDay1}" alt="">
                            <h5 class="Gdegree-other-days">${maxTempday2}°C</h5>
                            <p class="ldegree-other-days">${minTempday2}°C</p>
                            <span id="state-weather">${conditionTextDay1}</span>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 g-lg-0">
                    <div id="forecast3" class="card">
                        <div class="card-header">
                            <p class="m-0 p-0 text-center">${weekday2}</p>
                        </div>
                        <div id="card-body-forecast3" class="card-body text-center">
                            <img class="py-4" src="${conditionIconDay2}" alt="">
                            <h5 class="Gdegree-other-days">${maxTempday3}°C</h5>
                            <p class="ldegree-other-days">${minTempday3}°C</p>
                            <span id="state-weather">${conditionTextDay2}</span>
                        </div>
                    </div>
                </div>`

    rowData.innerHTML = cartona;

}


locationInputUser.addEventListener("input", function () {
    if (locationInputUser.value.trim() === "") return;
    Search();
})

window.addEventListener("load", async function () {
    let defaultCityName = "London";
    await weatherApi(defaultCityName);
});
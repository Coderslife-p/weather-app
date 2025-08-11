let btn = document.querySelector("button");
let inp = document.querySelector("input");

btn.addEventListener("click", function () {
    let city = inp.value;
    //let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=X2FTDG22X5XHV8VGMP7V887GN&contentType=json`;
//let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=X2FTDG22X5XHV8VGMP7V887GN&contentType=json`;
    let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=X2FTDG22X5XHV8VGMP7V887GN&contentType=json`;
    fetch(url)
        .then(function (response) {
            console.log("response received");
            return response.json();
        })
        .then(function (data) {
            console.log("weather");

            document.querySelector(".city").innerText = `City: ${data.address}`;
            document.querySelector(".temperature").innerText = `Temperature: ${data.days[0].temp}°F`;
            document.querySelector(".condition").innerText = `Condition: ${data.days[0].conditions}`;
            document.querySelector(".icon").src = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/PNG/4th Set - Color/${data.days[0].icon}.png`;
        })
        .catch(function (error) {
            alert("Please enter a valid city name or check your internet/API key.");
            console.error(error);
        });
});

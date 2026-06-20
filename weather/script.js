const API_KEY = '82dcceed07f53ccf8d833468324d3647'; 

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const resultDiv = document.getElementById('result');
    
    if (!city) return;

    resultDiv.innerHTML = "Loading...";

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
        
        if (!response.ok) throw new Error("City not found!");

        const data = await response.json();
        
        resultDiv.innerHTML = `
            <h2>${data.name}</h2>
            <h1 style="font-size: 3rem;">${Math.round(data.main.temp)}°C</h1>
            <p style="text-transform: capitalize;">${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}% | Wind: ${data.wind.speed} m/s</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
    }
}
document.getElementById("getWeather").addEventListener("click", getWeather);

async function getWeather() {
  let city = document.getElementById("city").value.trim();
  let apiKey = "b60a53338e52a85fce4b0c8eb270f728";  
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    let data = await response.json();

    document.getElementById("weather").innerText = 
      `📍 ${data.name}  
       🌡 Temp: ${data.main.temp}°C  
       🌤 Condition: ${data.weather[0].description}`;
  } catch (error) {
    document.getElementById("weather").innerText = "❌ City not found or API error!";
    console.error(error);
  }
}

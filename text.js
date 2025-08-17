async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "af9ea93c4c903b19623b33b9fbc9b860";
  const url = https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("weather").innerHTML = <p>City not found ❌</p>;
      return;
    }

    document.getElementById("weather").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="icon">
      <p><b>${Math.round(data.main.temp)}°C</b></p>
      <p>${data.weather[0].description}</p>
    `;
  } catch (error) {
    document.getElementById("weather").innerHTML = <p>Something went wrong ⚠</p>;
  }
}
import React, { useEffect, useRef, useState } from "react";


const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");
  const inputRef = useRef();

  const search = async (city) => {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    try {
      setError("");
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        setError("City not found");
        setWeatherData(null);
        return;
      }

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        location: data.name,
      });
    } catch (err) {
      console.error("Error fetching weather data:", err);
      setError("Something went wrong. Try again.");
    }
  };

  useEffect(() => {
    search("Ibadan");
  }, []);

  return (
    <div className="display-card">
      <div className="searchbar">
        <input ref={inputRef} type="text" placeholder="Enter a location" />
        <button onClick={() => search(inputRef.current.value)}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weatherData && (
        <div className="weather-details">
          <h2>{weatherData.location}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
            alt="Weather Icon"
          />

          <h1>{weatherData.temperature}°C</h1>
          <p style={{ textTransform: "capitalize" }}>{weatherData.description}</p>

          <div className="humidity">
            <h3>Humidity</h3>
            <p>{weatherData.humidity}%</p>
          </div>

          <div className="wind-speed">
            <h3>Wind Speed</h3>
            <p>{weatherData.windSpeed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather
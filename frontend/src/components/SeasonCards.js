import React, { useEffect, useState } from "react";
import axios from "axios";

// OpenWeather API key from .env
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function SeasonCards({ city }) {

  const [weather, setWeather] = useState(null);

  useEffect(() => {

    if (!city || city.trim() === "") return;

    const fetchWeather = async () => {
      try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        setWeather(res.data);

      } catch (err) {
        console.log("Season Error:", err);
        setWeather(null);
      }
    };

    fetchWeather();

  }, [city]);

  // 🔥 SAFE CHECK (FIX ERROR)
  if (!weather || !weather.main) {
    return <p>Loading seasons...</p>;
  }

  return (
    <div className="card">

      <h2>🌾 Seasons Overview</h2>

      <p>🌡 Temp: {Math.round(weather.main.temp)}°C</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>☁ Weather: {weather.weather[0].main}</p>

      <h3>🌱 Suggested Crops</h3>
      <p>Rice | Wheat | Cotton | Maize</p>

    </div>
  );
}

export default SeasonCards;
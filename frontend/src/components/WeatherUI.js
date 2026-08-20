import React, { useEffect, useState } from "react";
import axios from "axios";

// OpenWeather API key from .env
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function WeatherUI({ city }) {

  const [weather, setWeather] = useState(null);

  useEffect(() => {

    if (!city || city.trim() === "") return;

    const fetchWeather = async () => {
      try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        // ✅ VALIDATION FIX
        if (res.data.cod !== 200) {
          throw new Error("Invalid city");
        }

        setWeather(res.data);

      } catch (err) {
        console.log("Weather Error:", err);

        // 🔥 FALLBACK (PREVENT CRASH)
        setWeather({
          name: city,
          main: { temp: 0 },
          weather: [{ main: "Unavailable" }]
        });
      }
    };

    fetchWeather();

  }, [city]);

  if (!weather || !weather.main) {
    return <div className="advanced-weather">Loading weather...</div>;
  }

  return (
    <div className="advanced-weather">
      <h2>📍 {weather.name}</h2>
      <h1>{Math.round(weather.main.temp)}°C</h1>
      <p>{weather.weather[0].main}</p>
    </div>
  );
}

export default WeatherUI;
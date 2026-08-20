import { useEffect, useState } from "react";

// OpenWeather API key from .env
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function WeatherCard({ city }) {

  const [data, setData] = useState(null);

  useEffect(() => {

    if (!city) return;

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
      .then(res => res.json())
      .then(result => {

        // ✅ VALIDATION FIX
        if (!result || result.cod !== 200 || !result.main) {
          setData(null);
          return;
        }

        setData({
          temp: result.main.temp,
          humidity: result.main.humidity,
          city: result.name
        });
      })
      .catch(() => setData(null));

  }, [city]);

  if (!data) return <p>Loading weather...</p>;

  return (
    <div className="weather-card">
      <h3>🌦 Weather</h3>
      <p>📍 {data.city}</p>
      <p>🌡 {data.temp}°C</p>
      <p>💧 {data.humidity}%</p>
    </div>
  );
}

export default WeatherCard;
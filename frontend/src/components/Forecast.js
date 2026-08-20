import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

// OpenWeather API key from .env
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function Forecast({ city }) {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {

    if (!city) return;

    const fetchForecast = async () => {
      try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
        );

        const list = res.data.list || [];

        // 🔥 SAFE DATA
        const months = [
          list[0],
          list[8],
          list[16],
        ].filter(Boolean); // remove undefined

        setForecast(months);

      } catch (err) {
        console.log("Forecast Error:", err);
        setForecast([]);
      }
    };

    fetchForecast();

  }, [city]);

  if (!forecast.length) return <p>Loading forecast...</p>;

  return (
    <div className="forecast">
      <h2>🌦 3-Month Weather Forecast</h2>

      {forecast.map((item, i) => (
        <motion.div key={i} className="forecast-card">

          <h3>Month {i + 1}</h3>

          <p>🌡 {item?.main?.temp || 0}°C</p>
          <p>💧 {item?.main?.humidity || 0}%</p>
          <p>🌧 {Math.round((item?.pop || 0) * 100)}%</p>
          <p>🌬 {item?.wind?.speed || 0} km/h</p>
          <p>☁ {item?.weather?.[0]?.main || "N/A"}</p>

        </motion.div>
      ))}
    </div>
  );
}

export default Forecast;
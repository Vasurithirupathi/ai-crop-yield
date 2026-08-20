import React, { useState, useEffect } from "react";
import WeatherUI from "./WeatherUI";
import WeatherCard from "./WeatherCard";
import MarketCard from "./MarketCard";
import FinanceCard from "./FinanceCard";
import Forecast from "./Forecast";
import SeasonCards from "./SeasonCards";
import Form from "./Form";
import FarmMap from "./FarmMap";
import StatsCards from "./StatsCards";
import Result from "./Result";
import AnalyticsPanel from "./AnalyticsPanel";
import AgriFinancePanel from "./AgriFinancePanel";

// OpenWeather API key from .env
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function Dashboard() {

  // 🌍 GLOBAL STATES
  const [city, setCity] = useState("Hyderabad");
  const [crop, setCrop] = useState("Rice");

  // 🤖 AI STATES
  const [result, setResult] = useState(null);
  const [inputs, setInputs] = useState(null);

  // 📍 AUTO GPS LOCATION
  useEffect(() => {

    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async (pos) => {

        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {

          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
          );

          const data = await res.json();

          if (data?.name) {
            setCity(data.name);
          }

        } catch (err) {
          console.log("GPS error:", err);
        }

      },
      (err) => {
        console.log("Location denied:", err);
      }
    );

  }, []);

  return (
    <div className="dashboard">

      {/* 💎 KPI CARDS */}
      <StatsCards
        result={result}
        city={city}
        crop={crop}
      />

      {/* 🌦 MAIN WEATHER */}
      <WeatherUI city={city} />

      {/* 🌾 INPUT FORM */}
      <Form
        setCity={setCity}
        setCrop={setCrop}
        setResult={setResult}
        setInputs={setInputs}
      />

      {/* 🗺 MAP */}
      <FarmMap setCity={setCity} />

      {/* 🌦 WEATHER + MARKET */}
      <div className="grid">
        <WeatherCard city={city} />
        <MarketCard />
      </div>

      {/* 💰 FINANCE CARD */}
      <FinanceCard crop={crop} />

      {/* ✅ AGRI FINANCE PANEL */}
      <AgriFinancePanel acres={5} />

      {/* 🌦 FORECAST */}
      <Forecast city={city} />

      {/* 🌱 SEASON CARDS */}
      <SeasonCards city={city} />

      {/* 🤖 RESULT */}
      <Result
        data={result}
        inputs={inputs}
      />

      {/* 📊 ANALYTICS */}
      <AnalyticsPanel result={result} />

    </div>
  );
}

export default Dashboard;
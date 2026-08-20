import React from "react";
import "./StatsCards.css";

function StatsCards({ result, city, crop }) {

  const cards = [
    {
      title: "🌾 Yield",
      value: result?.prediction || "--",
      color: "#00ff9f"
    },
    {
      title: "📍 City",
      value: city,
      color: "#00f0ff"
    },
    {
      title: "🌱 Crop",
      value: crop,
      color: "#ff00ff"
    },
    {
      title: "💰 Profit",
      value: result ? `₹${Math.round(result.prediction * 10)}` : "--",
      color: "#ffaa00"
    }
  ];

  return (
    <div className="stats-grid">
      {cards.map((card, i) => (
        <div key={i} className="stats-card">
          <p className="stats-title">{card.title}</p>
          <h2 className="stats-value" style={{ color: card.color }}>
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
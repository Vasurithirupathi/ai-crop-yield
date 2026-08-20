import React from "react";
import { Line, Bar } from "react-chartjs-2";
import "./AnalyticsPanel.css";

function AnalyticsPanel({ result }) {

  // 📈 SAMPLE TREND DATA
  const trendData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Yield Trend",
        data: [200, 300, 280, 400, result?.prediction || 350],
        borderColor: "#00f0ff",
        tension: 0.4
      }
    ]
  };

  // 📊 CROP COMPARISON
  const cropData = {
    labels: ["Rice", "Wheat", "Cotton", "Maize"],
    datasets: [
      {
        label: "Market Performance",
        data: [2100, 2000, 5800, 1800],
        backgroundColor: ["#ff00ff", "#00f0ff", "#00ff9f", "#ffaa00"]
      }
    ]
  };

  return (
    <div className="analytics">

      <h2>📊 Analytics Dashboard</h2>

      <div className="analytics-grid">

        {/* 📈 TREND */}
        <div className="analytics-card">
          <h3>📈 Yield Trend</h3>
          <Line data={trendData} />
        </div>

        {/* 📊 COMPARISON */}
        <div className="analytics-card">
          <h3>🌾 Crop Comparison</h3>
          <Bar data={cropData} />
        </div>

      </div>

    </div>
  );
}

export default AnalyticsPanel;
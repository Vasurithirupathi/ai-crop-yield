import React, { useEffect, useState } from "react";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

function Result({ data, inputs }) {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!inputs) return;

    const interval = setInterval(() => {
      setHistory(prev => [
        ...prev.slice(-6),
        {
          rainfall: Number(inputs.rainfall) || 0,
          temp: Number(inputs.temperature) || 0,
          soil: Number(inputs.soil) || 0,
          ph: Number(inputs.ph) || 0
        }
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, [inputs]);

  if (!inputs) {
    return <div className="card fade-in">Enter data to see AI analysis</div>;
  }

  const liveData = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      { label: "Rainfall", data: history.map(d => d.rainfall), borderColor: "#00f0ff" },
      { label: "Temp", data: history.map(d => d.temp), borderColor: "#ff00ff" },
      { label: "Soil", data: history.map(d => d.soil), borderColor: "#00ff9f" },
      { label: "pH", data: history.map(d => d.ph), borderColor: "#ffaa00" }
    ]
  };

  const yieldData = {
    labels: ["Current", "Ideal"],
    datasets: [
      {
        label: "Yield",
        data: [data?.prediction || 0, 500],
        backgroundColor: ["#ff00ff", "#00ff9f"]
      }
    ]
  };

  const insights = [];

  if (Number(inputs.rainfall) > 200)
    insights.push("🌧️ High rainfall boosting yield");

  if (Number(inputs.temperature) > 35)
    insights.push("🌡️ High temp may reduce yield");

  if (Number(inputs.soil) < 3)
    insights.push("🧪 Poor soil quality");

  if (Number(inputs.ph) < 5.5)
    insights.push("⚗️ Soil too acidic");

  return (
    <div>

      {/* 📊 GRAPH */}
      <div className="card slide-up">
        <h3>📊 Live Sensor Flow</h3>
        <Line data={liveData} />
      </div>

      {/* 📈 RESULT */}
      {data && (
        <div className="card zoom-in">
          <h3>📈 Yield Prediction</h3>
          <Bar data={yieldData} />

          <h2 className="glow-text">🌾 {data.prediction}</h2>
          <p>{data.suggestion}</p>

          <div className="tips-container">
            {(data?.optimization && data.optimization.length > 0
              ? data.optimization
              : [
                  "✅ Maintain irrigation",
                  "🌱 Use balanced fertilizer",
                  "🧪 Improve soil health",
                  "🌦 Monitor weather"
                ]
            ).map((tip, i) => (
              <div
                key={i}
                className="tip-box slide-left"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                👉 {tip}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 🧠 INSIGHTS */}
      <div className="card fade-in">
        <h3>🧠 AI Insights</h3>

        <div className="tips-container">
          {insights.map((i, index) => (
            <div key={index} className="tip-box">
              👉 {i}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Result;
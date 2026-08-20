import React from "react";
import "./AgriFinancePanel.css";

function AgriFinancePanel({ acres = 5 }) {

  // 💰 BASIC CALCULATION LOGIC
  const investment = acres * 35000;
  const revenue = acres * 65000;
  const profit = revenue - investment;
  const margin = Math.round((profit / revenue) * 100);

  // 🌱 CROP SUGGESTION (STATIC AI STYLE)
  const crops = [
    { name: "Wheat", tag: "Recommended" },
    { name: "Maize", tag: "Recommended" },
    { name: "Cotton", tag: "High Profit" },
    { name: "Rice", tag: "Stable" }
  ];

  return (
    <div className="agri-panel">

      {/* 💰 FINANCIAL CARD */}
      <div className="finance-card">

        <h2>📈 Financial Analysis for {acres} Acres</h2>

        <div className="finance-grid">

          <div>
            <h3>₹{investment.toLocaleString()}</h3>
            <p>Total Investment</p>
          </div>

          <div>
            <h3>₹{revenue.toLocaleString()}</h3>
            <p>Expected Revenue</p>
          </div>

          <div>
            <h3>₹{profit.toLocaleString()}</h3>
            <p>Expected Profit</p>
          </div>

          <div>
            <h3>{margin}%</h3>
            <p>Profit Margin</p>
          </div>

        </div>

      </div>

      {/* 🌱 CROP RECOMMENDATION */}
      <div className="crop-rec-card">

        <h2>🌱 Alternative Crop Recommendations</h2>

        <div className="crop-list">
          {crops.map((crop, i) => (
            <div key={i} className="crop-item">
              <span>{crop.name}</span>
              <span className="tag">{crop.tag}</span>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default AgriFinancePanel;
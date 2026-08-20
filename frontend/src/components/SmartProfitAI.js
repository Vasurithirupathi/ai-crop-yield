import React, { useEffect, useState } from "react";
import { getMandiPrices } from "../services/mandiApi";

function SmartProfitAI({ inputs }) {

  const [bestCrop, setBestCrop] = useState("");
  const [profit, setProfit] = useState(0);
  const [allData, setAllData] = useState([]);

  useEffect(() => {

    const calculateProfit = async () => {

      const prices = await getMandiPrices();

      let best = "";
      let maxProfit = 0;
      let tempData = [];

      Object.keys(prices).forEach(crop => {

        // 🧠 AI LOGIC
        const estimatedYield =
          (inputs?.rainfall || 100) *
          (inputs?.fertilizer || 10) *
          0.05;

        const currentProfit = estimatedYield * prices[crop];

        tempData.push({
          crop,
          profit: Math.round(currentProfit)
        });

        if (currentProfit > maxProfit) {
          maxProfit = currentProfit;
          best = crop;
        }
      });

      setAllData(tempData);
      setBestCrop(best);
      setProfit(Math.round(maxProfit));

    };

    calculateProfit();

  }, [inputs]);

  return (
    <div className="card">

      <h3>🤖 Smart Profit AI</h3>

      <p>🌱 Best Crop: <b>{bestCrop}</b></p>
      <p>💰 Estimated Profit: ₹{profit}</p>

      <h4 style={{ marginTop: "10px" }}>📊 All Crop Profits</h4>

      {allData.map((item, index) => (
        <p key={index}>
          {item.crop} → ₹{item.profit}
        </p>
      ))}

    </div>
  );
}

export default SmartProfitAI;
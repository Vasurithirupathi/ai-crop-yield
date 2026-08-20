import { useState } from "react";

const cropData = {
  Rice: { cost: 35000, yield: 20, price: 2100 },
  Wheat: { cost: 30000, yield: 18, price: 2000 },
  Cotton: { cost: 40000, yield: 15, price: 5500 },
  Maize: { cost: 25000, yield: 22, price: 1800 }
};

function FinanceCard({ crop }) {

  const [acres, setAcres] = useState(5);
  const [result, setResult] = useState(null);

  const calculate = () => {

    const data = cropData[crop];

    const investment = acres * data.cost;
    const revenue = acres * data.yield * data.price;
    const profit = revenue - investment;
    const margin = Math.round((profit / revenue) * 100);

    setResult({ investment, revenue, profit, margin });
  };

  return (
    <div className="finance-card">

      <h2>💰 Financial Analysis</h2>

      <input
        type="number"
        value={acres}
        onChange={(e) => setAcres(Number(e.target.value))}
      />

      <button onClick={calculate}>Calculate</button>

      {result && (
        <div className="finance-result">

          <h3>{crop} for {acres} Acres</h3>

          <div className="finance-grid">

            <div>
              <h2>₹{result.investment.toLocaleString()}</h2>
              <p>Investment</p>
            </div>

            <div>
              <h2>₹{result.revenue.toLocaleString()}</h2>
              <p>Revenue</p>
            </div>

            <div>
              <h2>₹{result.profit.toLocaleString()}</h2>
              <p>Profit</p>
            </div>

            <div>
              <h2>{result.margin}%</h2>
              <p>Margin</p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default FinanceCard;
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

function MarketCard() {
  const [data, setData] = useState({
    rice: 2100,
    wheat: 2000,
    cotton: 5800,
  });

  const { t } = useTranslation();

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        rice: prev.rice + Math.floor(Math.random() * 20 - 10),
        wheat: prev.wheat + Math.floor(Math.random() * 20 - 10),
        cotton: prev.cotton + Math.floor(Math.random() * 20 - 10),
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="market-card">
      <h3>{t("market")}</h3>

      <p>🌾 Rice: ₹{data.rice}</p>
      <p>🌾 Wheat: ₹{data.wheat}</p>
      <p>🌾 Cotton: ₹{data.cotton}</p>
    </div>
  );
}

export default MarketCard;
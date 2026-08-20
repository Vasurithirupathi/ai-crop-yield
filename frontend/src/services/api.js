const BASE_URL = "http://127.0.0.1:8000/api";

export const predictAPI = async (data) => {
  const res = await fetch(`${BASE_URL}/predict/`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getWeather = async () => {
  const res = await fetch(`${BASE_URL}/weather/`);
  return res.json();
};

export const getMarket = async () => {
  const res = await fetch(`${BASE_URL}/market/`);
  return res.json();
};

export const getFinance = async (acres) => {
  const res = await fetch(`${BASE_URL}/finance/`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ acres }),
  });
  return res.json();
};
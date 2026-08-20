import React, { useState } from "react";

function Form({ setCity, setCrop, setResult, setInputs }) {

  const [form, setForm] = useState({
    city: "Hyderabad",
    crop: "Rice",
    rainfall: "",
    temperature: "",
    fertilizer: "",
    soil: "",
    ph: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.city.trim()) {
      alert("Enter valid city");
      return;
    }

    setCity(form.city);
    setCrop(form.crop);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/predict/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          rainfall: Number(form.rainfall),
          temperature: Number(form.temperature),
          fertilizer: Number(form.fertilizer),
          soil: Number(form.soil),
          ph: Number(form.ph)   //  ADDED
        })
      });

      const data = await res.json();

      setResult(data);
      setInputs(form);

    } catch (err) {
      console.log("API ERROR:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">

      <h2>🌾 Farm + Location Input</h2>

      <div className="form-grid">

        <input
          type="text"
          placeholder="📍 City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />

        <select
          value={form.crop}
          onChange={(e) => setForm({ ...form, crop: e.target.value })}
        >
          <option value="Rice">Rice</option>
          <option value="Wheat">Wheat</option>
          <option value="Cotton">Cotton</option>
          <option value="Maize">Maize</option>
        </select>

        <input
          placeholder="🌧 Rainfall"
          onChange={(e) => setForm({ ...form, rainfall: e.target.value })}
        />

        <input
          placeholder="🌡 Temperature"
          onChange={(e) => setForm({ ...form, temperature: e.target.value })}
        />

        <input
          placeholder="🌱 Fertilizer"
          onChange={(e) => setForm({ ...form, fertilizer: e.target.value })}
        />

        <input
          placeholder="🧪 Soil Quality"
          onChange={(e) => setForm({ ...form, soil: e.target.value })}
        />

        <input
          placeholder="⚗️ pH Value (0–14)"
          onChange={(e) => setForm({ ...form, ph: e.target.value })}
        />

      </div>

      <button type="submit" className="predict-btn">
        🚀 Predict
      </button>

    </form>
  );
}

export default Form;
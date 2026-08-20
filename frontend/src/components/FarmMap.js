import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// OpenWeather API key from .env
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function LocationMarker({ setCity }) {

  const [position, setPosition] = useState(null);

  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;

      setPosition(e.latlng);

      try {
        const res = await fetch(
          `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lng}&limit=1&appid=${API_KEY}`
        );

        const geo = await res.json();

        // SMART FIX (IMPORTANT)
        const cityName =
          geo[0]?.name && geo[0].name.length > 2
            ? geo[0].name
            : geo[0]?.state || "Hyderabad";

        setCity(cityName);

      } catch (err) {
        console.log("Map Error:", err);
        setCity("Hyderabad");
      }
    }
  });

  return position ? <Marker position={position} /> : null;
}

function FarmMap({ setCity }) {

  return (
    <div style={{ height: "400px", marginTop: "20px" }}>

      <MapContainer
        center={[17.385, 78.4867]}
        zoom={6}
        style={{ height: "100%", borderRadius: "15px" }}
      >

        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker setCity={setCity} />

      </MapContainer>

    </div>
  );
}

export default FarmMap;
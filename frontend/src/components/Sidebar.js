import React, { useState } from "react";
import "./Sidebar.css";

function Sidebar() {

  const [active, setActive] = useState("Dashboard");

  const menu = [
    { name: "Dashboard", icon: "🏠" },
    { name: "Crop Analysis", icon: "🌱" },
    { name: "Reports", icon: "📊" }
  ];

  return (
    <div className="sidebar">

      <h2 className="logo">🌾 AgroAI</h2>

      <ul>
        {menu.map((item) => (
          <li
            key={item.name}
            className={active === item.name ? "active" : ""}
            onClick={() => setActive(item.name)}
          >
            <span className="icon">{item.icon}</span>
            {item.name}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Sidebar;
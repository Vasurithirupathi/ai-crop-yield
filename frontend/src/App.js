import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import LanguageSelector from "./components/LanguageSelector";
import { useTranslation } from "react-i18next";
import "./App.css";

function App() {
  const { t } = useTranslation();

  return (
    <div className="app-wrapper">

      {/* 🌾 SIDEBAR */}
      <Sidebar />

      {/* 🚀 MAIN CONTENT */}
      <div className="main-content">

        {/* 🔝 TOP BAR */}
        <div className="top-bar">

          <h1 className="title">
            🌾 {t("title")}
          </h1>

          <LanguageSelector />

        </div>

        {/* 📊 DASHBOARD */}
        <div className="dashboard-container">
          <Dashboard />
        </div>

      </div>

    </div>
  );
}

export default App;
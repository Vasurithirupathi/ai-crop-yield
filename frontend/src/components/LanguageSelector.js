import { useState } from "react";
import i18n from "i18next";

function LanguageSelector() {
  const [open, setOpen] = useState(false);

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    setOpen(false);
  };

  return (
    <div className="lang-container">
      <button onClick={() => setOpen(!open)} className="lang-btn">
        🌐 Language
      </button>

      {open && (
        <div className="lang-dropdown">
          <p onClick={() => changeLang("en")}>US English</p>
          <p onClick={() => changeLang("hi")}>हिंदी</p>
          <p onClick={() => changeLang("te")}>తెలుగు</p>
        </div>
      )}
    </div>
  );
}

export default LanguageSelector;
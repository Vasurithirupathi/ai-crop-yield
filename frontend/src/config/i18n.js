import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      title: "AI Smart Farming",
      weather: "Weather",
      market: "Market Prices",
      finance: "Financial Analysis",
    },
  },
  hi: {
    translation: {
      title: "स्मार्ट खेती",
      weather: "मौसम",
      market: "बाजार मूल्य",
      finance: "वित्तीय विश्लेषण",
    },
  },
  te: {
    translation: {
      title: "స్మార్ట్ వ్యవసాయం",
      weather: "వాతావరణం",
      market: "మార్కెట్ ధరలు",
      finance: "ఆర్థిక విశ్లేషణ",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
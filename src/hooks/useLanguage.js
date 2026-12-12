import { useState, useEffect } from "react";

// useLanguage remembers English or Arabic, flips the page direction, and saves the choice.
function useLanguage() {
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem("language", language);
  }, [language]);

  return { language, setLanguage };
}

export default useLanguage;

import { useState, useEffect } from "react";

// useTheme: remembers light or dark, applies it to the page, and saves it for the next visit.
function useTheme() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return { theme, setTheme };
}

export default useTheme;

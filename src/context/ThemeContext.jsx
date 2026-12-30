import { createContext, useState, useEffect } from "react";

// ThemeContext: the shared box that holds the theme for the whole app.
export const ThemeContext = createContext(null);

// ThemeProvider: keeps the theme in ONE place. Every component that asks for the theme gets the same value.
export function ThemeProvider({ children }) {
  // theme: the choice of the user. It can be "light", "dark" or "system". We read the saved choice first.
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    // media: asks the browser "does this device prefer dark mode?"
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    // apply: turns the dark class on or off. With "system" we follow the device.
    function apply() {
      const isDark = theme === "dark" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("dark", isDark);
    }
    apply();
    localStorage.setItem("theme", theme);
    // If the device changes its mode (for example at night) and the choice is "system", apply again.
    media.addEventListener("change", apply);
    // Cleanup: stop listening when the theme changes, so we never listen twice.
    return () => media.removeEventListener("change", apply);
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}


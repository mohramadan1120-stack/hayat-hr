import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

// useTheme: gives the shared theme and setTheme from the ThemeProvider, so every component sees the same value.
function useTheme() {
  return useContext(ThemeContext);
}

export default useTheme;
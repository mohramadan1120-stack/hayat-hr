import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import "./i18n.js";
import { EmployeesProvider } from "./context/EmployeesContext.jsx";
import { ThemeProvider } from "./context/ThemeContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <EmployeesProvider>
        <ThemeProvider>
        <App />
        </ThemeProvider>
      </EmployeesProvider>
    </BrowserRouter>
  </StrictMode>,
);


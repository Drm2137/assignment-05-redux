// src/context/ThemeContext.js
import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  const darkPalette = {
    background: "radial-gradient(circle at top, #191326 0, #050509 55%)",
    surface: "#0d0d14",
    card: "#151521",
    textPrimary: "#f5f5ff",
    textSecondary: "#a0a3c0",
    accent: "#7b5cff",
    accentSecondary: "#ff4d8b",
    muted: "#4a4d6e",
    border: "rgba(255,255,255,0.06)",
    glowShadow: "0 0 24px rgba(123,92,255,0.55)",
    softShadow: "0 18px 45px rgba(0,0,0,0.6)",
    pillBg: "rgba(255,255,255,0.06)",
    gradient: "linear-gradient(135deg, #ff4d8b, #7b5cff)",
    gradientSoft:
      "linear-gradient(145deg, rgba(255,77,139,0.18), rgba(123,92,255,0.18))",
  };

  const lightPalette = {
    background: "radial-gradient(circle at top, #ffffff 0, #dde1ff 55%)",
    surface: "#f5f5ff",
    card: "#ffffff",
    textPrimary: "#191326",
    textSecondary: "#555978",
    accent: "#6246ea",
    accentSecondary: "#ff4d8b",
    muted: "#767b98",
    border: "rgba(25,19,38,0.08)",
    glowShadow: "0 0 18px rgba(98,70,234,0.4)",
    softShadow: "0 18px 35px rgba(0,0,0,0.14)",
    pillBg: "rgba(25,19,38,0.05)",
    gradient: "linear-gradient(135deg, #ff4d8b, #6246ea)",
    gradientSoft:
      "linear-gradient(145deg, rgba(255,77,139,0.14), rgba(98,70,234,0.16))",
  };

  const colors = darkMode ? darkPalette : lightPalette;

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, colors }}>
      <div
        style={{
          minHeight: "100vh",
          background: colors.background,
          color: colors.textPrimary,
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          transition: "background 0.35s ease, color 0.35s ease",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

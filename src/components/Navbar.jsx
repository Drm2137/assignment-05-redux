// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { darkMode, toggleTheme, colors } = useTheme();

  const linkBase = {
    padding: "0.45rem 1.1rem",
    borderRadius: "999px",
    fontSize: "0.9rem",
    fontWeight: 500,
    textDecoration: "none",
    transition: "all 0.25s ease",
  };

  const getLinkStyle = ({ isActive }) => ({
    ...linkBase,
    color: isActive ? "#ffffff" : colors.textSecondary,
    background: isActive ? colors.gradient : "transparent",
    boxShadow: isActive ? colors.glowShadow : "none",
  });

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(16px)",
        background:
          "linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.4))",
        borderBottom: `1px solid ${colors.border}`,
        boxShadow: colors.softShadow,
      }}
    >
      <nav
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "0.9rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}
      >
        {/* Left brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: "999px",
              background: colors.gradient,
              boxShadow: colors.glowShadow,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontWeight: 600,
                fontSize: "1rem",
                letterSpacing: "0.04em",
              }}
            >
              CSCI 6333 · React SPA
            </span>
            <span
              style={{
                fontSize: "0.75rem",
                color: colors.textSecondary,
              }}
            >
              Redux · Router · UI Theming
            </span>
          </div>
        </div>

        {/* Center nav links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <NavLink to="/shopping" style={getLinkStyle}>
            Shopping Cart
          </NavLink>
          <NavLink to="/todo" style={getLinkStyle}>
            To-Do App
          </NavLink>
        </div>

        {/* Right: user + theme toggle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.25rem",
          }}
        >
          <div
            style={{
              textAlign: "right",
              lineHeight: 1.1,
            }}
          >
            <div
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              Mohana Akhil Verma
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: colors.textSecondary,
              }}
            >
              B00123710 · Assignment 05
            </div>
          </div>

          <button
            onClick={toggleTheme}
            type="button"
            style={{
              border: "none",
              cursor: "pointer",
              borderRadius: "999px",
              padding: "0.14rem",
              background: colors.pillBg,
              display: "flex",
              alignItems: "center",
              boxShadow: colors.glowShadow,
            }}
          >
            <div
              style={{
                padding: "0.25rem 0.75rem",
                borderRadius: "999px",
                fontSize: "0.8rem",
                fontWeight: 500,
                color: darkMode ? colors.textSecondary : "#ffffff",
              }}
            >
              Light
            </div>
            <div
              style={{
                padding: "0.25rem 0.85rem",
                borderRadius: "999px",
                fontSize: "0.8rem",
                fontWeight: 600,
                background: darkMode ? colors.gradient : "transparent",
                color: darkMode ? "#ffffff" : colors.textSecondary,
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
                boxShadow: darkMode ? colors.glowShadow : "none",
              }}
            >
              {darkMode ? "Dark" : "Dark"}
              <span role="img" aria-label="sparkles">
                ✨
              </span>
            </div>
          </button>
        </div>
      </nav>
    </header>
  );
}

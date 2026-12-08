import React, { useState } from "react";
import { Link } from "react-router-dom";
import { THEMES } from "../App";

export function Header({ setShowContactForm, theme, themeKey, setThemeKey }) {
  // [ADDED] State for responsive mobile hamburger menu toggle
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
    { name: "Education", path: "/education" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md bg-opacity-90 ${theme.bg} pb-4 pt-2 border-b ${theme.border} transition-all duration-300`}
    >
      <div className="flex justify-between items-center">
        {/* Brand Logo */}
        <Link
          to="/"
          className={`text-xl sm:text-2xl font-extrabold ${theme.accent} ${theme.fontHeading} tracking-wider`}
        >
          Anshika<span className={theme.textPrimary}>.dev</span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className={`hidden lg:flex items-center gap-5 text-sm ${theme.textSecondary}`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`px-3 py-1.5 rounded-full transition-all duration-300 hover:scale-105 ${theme.accentBg.replace("bg-", "hover:bg-").split(" ")[0]} hover:text-red-600 font-medium`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* [ADDED] Right Controls: Multi-Theme Switcher + Hire Me + Hamburger Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Color Theme Selector Dropdown */}
          <select
            aria-label="Select Color Theme"
            value={themeKey}
            onChange={(e) => setThemeKey(e.target.value)}
            className={`text-xs sm:text-sm px-2.5 py-1.5 rounded-lg border ${theme.border} ${theme.surface} ${theme.textPrimary} outline-none cursor-pointer transition-all`}
          >
            {Object.entries(THEMES).map(([key, val]) => (
              <option key={key} value={key}>
                🎨 {val.name}
              </option>
            ))}
          </select>

          {/* Hire Me CTA */}
          <button
            onClick={() => setShowContactForm(true)}
            className={`hidden sm:inline-block ${theme.accentBg} px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-transform duration-300 hover:scale-105 cursor-pointer shadow-md`}
          >
            Hire Me
          </button>

          {/* Mobile/Tablet Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className={`lg:hidden p-2 rounded-lg border ${theme.border} ${theme.surface} ${theme.textPrimary} focus:outline-none`}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-0.5 w-full bg-current transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* [ADDED] Collapsible Mobile Drawer Menu with Hide & Cover Animation */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen
            ? "max-h-96 opacity-100 mt-4 pt-4 border-t " + theme.border
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${theme.surface} ${theme.textPrimary} hover:translate-x-2 transition-transform duration-200`}
            >
              {link.name}
            </Link>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              setShowContactForm(true);
            }}
            className={`w-full text-center ${theme.accentBg} py-2.5 rounded-lg font-bold text-sm mt-2`}
          >
            Hire Me
          </button>
        </nav>
      </div>
    </header>
  );
}

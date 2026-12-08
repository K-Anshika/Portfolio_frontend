import React from "react";

export function Footer({ setShowContactForm, theme }) {
  return (
    <footer className={`pt-10 border-t ${theme.border} text-center space-y-4`}>
      <h3 className={`text-xl sm:text-2xl font-bold ${theme.fontHeading}`}>
        Let's Build Something Together
      </h3>

      <p className={`text-xs sm:text-sm ${theme.textSecondary} max-w-md mx-auto`}>
        Currently seeking full-stack web | frontend developer opportunities. Feel free to reach out!
      </p>

      <button
        onClick={() => setShowContactForm(true)}
        className={`inline-block ${theme.accentBg} font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm transition-transform duration-300 hover:scale-105 cursor-pointer shadow-md`}
      >
        Contact Me
      </button>
      <p className={`text-xs ${theme.textSecondary} pt-6`}>
        © {new Date().getFullYear()} Kumari Anshika. Built with Vite, React &amp; Tailwind CSS.
      </p>
    </footer>
  );
}
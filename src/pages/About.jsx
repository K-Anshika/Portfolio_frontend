import React from "react";
import { Link } from "react-router-dom";
import myImage from "./profile.png";
import "./style.css";

export function About({ theme, setShowContactForm }) {
  return (
    <section
      id="about"
      className="min-h-[600px] flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-14 py-6 md:py-10"
    >
      {/* LEFT SIDE - Aligned Left with Hide & Cover Animation */}
      <div className="space-y-6 w-full lg:w-3/5 text-left animate-slide-left">
        {/* Decorative floating spinner pill */}
        <div className="flex items-center gap-3">
          <div className="animate-spin border-4 border-dotted border-current w-7 h-7 rounded-full opacity-75"></div>
          <div className={`inline-block ${theme.badge} text-xs font-semibold px-3 py-1 rounded-full border`}>
            Open to Full-Stack | Frontend Developer Roles
          </div>
        </div>

        {/* [MODIFIED] Responsive Heading with dynamic theme font family & size */}
        <h1 className={`text-3xl sm:text-5xl md:text-6xl font-extrabold ${theme.fontHeading} leading-tight`}>
          <span className="text-shadow-gray-800">Hi, I'm </span><span className={theme.accent}>Anshika</span>
        </h1>

        {/* Typing tagline */}
        <div className="max-w-fit">
          <p className={`text-base sm:text-xl ${theme.textSecondary} font-semibold ${theme.fontMono} overflow-hidden whitespace-nowrap border-r-2 border-current pr-2 animate-[typing_3.5s_steps(36)_forwards,blink_.75s_step-end_infinite]`}>
            Full-Stack MERN &amp; Frontend Developer
          </p>
        </div>

        {/* [MODIFIED] Hide & Cover reveal paragraph */}
        <p className={`${theme.textSecondary} text-sm sm:text-base leading-relaxed max-w-2xl animate-hide-cover transition-transform duration-300 hover:translate-x-2`}>
          Passionate Web Developer with strong expertise in React.js,
          Node.js, Express.js, MongoDB, and Tailwind CSS. Specialized in
          translating functional requirements into responsive, interactive, and
          visually engaging web applications.
        </p>

        {/* Responsive CTA Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            to="/projects"
            className={`${theme.accentBg} px-6 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all duration-300 hover:scale-105 shadow-lg`}
          >
            Explore My Work
          </Link>

          <button
            onClick={() => setShowContactForm && setShowContactForm(true)}
            className={`${theme.surface} border ${theme.border} ${theme.textPrimary} px-6 py-3 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300 hover:scale-105 cursor-pointer`}
          >
            Quick Contact
          </button>
        </div>

        {/* Quick Stats - Hanging Staggered Alignment on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-700/60">
          <div className={`${theme.surface} p-4 rounded-xl border ${theme.border} transition-all duration-300 hover:-translate-y-2 ${theme.glow}`}>
            <div className={`text-2xl font-extrabold ${theme.accent}`}>2+</div>
            <div className={`text-xs ${theme.textSecondary}`}>Projects Built</div>
          </div>

          <div className={`${theme.surface} p-4 rounded-xl border ${theme.border} sm:translate-y-2 transition-all duration-300 hover:-translate-y-1 ${theme.glow}`}>
            <div className={`text-2xl font-extrabold ${theme.accent}`}>MERN Stack & REST APIs</div>
            <div className={`text-xs ${theme.textSecondary}`}>Full-Stack Technologies</div>
          </div>

          <div className={`${theme.surface} p-4 rounded-xl border ${theme.border} transition-all duration-300 hover:-translate-y-2 ${theme.glow}`}>
            <div className={`text-2xl font-extrabold ${theme.accent}`}>8.99</div>
            <div className={`text-xs ${theme.textSecondary}`}>Degree CGPA</div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Floating / Flow Profile Avatar */}
      <div className="flex justify-center items-center w-full lg:w-2/5 animate-float-flow">
        <div
          className="
            relative
            w-56 h-56
            sm:w-64 sm:h-64
            md:w-80 md:h-80
            rounded-full
            flex
            items-center
            justify-center
            p-1.5
            overflow-hidden
            shadow-2xl
            before:absolute
            before:inset-[-10px]
            before:rounded-full
            before:bg-[conic-gradient(transparent,transparent,#a78bfa,#34d399)]
            before:animate-[spin_8s_linear_infinite]
          "
        >
          <div
            className={`
              relative
              z-10
              w-full
              h-full
              rounded-full
              ${theme.bg}
              flex
              justify-center
              items-center
              overflow-hidden
              border-4
              ${theme.border}
            `}
          >
            <img
              src={myImage}
              alt="Anshika Profile"
              className="w-[88%] h-auto object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
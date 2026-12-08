import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { About } from './pages/about'
import { Skills } from './pages/Skills'
import { Projects } from './pages/Projects'
import { Experience } from './pages/Experience'
import { Education } from './pages/Education'
import { Contact } from './pages/Contact'

// Multiple Color Themes configuration with matching font families, sizes, and palette classes
export const THEMES = {
  midnightViolet: {
    name: "Midnight Violet",
    bg: "bg-gray-900",
    surface: "bg-gray-800",
    border: "border-gray-700",
    textPrimary: "text-gray-100",
    textSecondary: "text-gray-400",
    accent: "text-violet-400",
    accentBg: "bg-violet-400 hover:bg-violet-300 text-gray-950",
    badge: "bg-violet-950 text-violet-300 border-violet-400",
    glow: "hover:border-purple-500 hover:shadow-[0_0_22px_rgba(139,92,246,0.55)]",
    fontHeading: "font-sans tracking-tight",
    fontBody: "font-sans text-base",
    fontMono: "font-mono text-xs"
  },
  emeraldCyber: {
    name: "Emerald Cyber",
    bg: "bg-slate-950",
    surface: "bg-slate-900",
    border: "border-emerald-800/60",
    textPrimary: "text-emerald-50",
    textSecondary: "text-slate-400",
    accent: "text-emerald-400",
    accentBg: "bg-emerald-400 hover:bg-emerald-300 text-slate-950",
    badge: "bg-emerald-950 text-emerald-300 border-emerald-400",
    glow: "hover:border-emerald-400 hover:shadow-[0_0_22px_rgba(16,185,129,0.5)]",
    fontHeading: "font-mono tracking-normal",
    fontBody: "font-sans text-[15px]",
    fontMono: "font-mono text-xs"
  },
  sunsetAmber: {
    name: "Sunset Rose",
    bg: "bg-stone-950",
    surface: "bg-stone-900",
    border: "border-amber-800/50",
    textPrimary: "text-amber-50",
    textSecondary: "text-stone-400",
    accent: "text-amber-400",
    accentBg: "bg-gradient-to-r from-amber-400 to-rose-500 hover:opacity-90 text-stone-950",
    badge: "bg-amber-950 text-amber-300 border-amber-400",
    glow: "hover:border-amber-400 hover:shadow-[0_0_22px_rgba(251,191,36,0.5)]",
    fontHeading: "font-serif tracking-wide",
    fontBody: "font-sans text-base",
    fontMono: "font-mono text-xs"
  },
  oceanLight: {
    name: "Daylight Ocean",
    bg: "bg-sky-50",
    surface: "bg-white",
    border: "border-sky-200",
    textPrimary: "text-slate-900",
    textSecondary: "text-slate-600",
    accent: "text-blue-600",
    accentBg: "bg-blue-600 hover:bg-blue-500 text-white",
    badge: "bg-blue-100 text-blue-800 border-blue-400",
    glow: "hover:border-blue-500 hover:shadow-[0_10px_25px_rgba(37,99,235,0.25)]",
    fontHeading: "font-sans tracking-tight",
    fontBody: "font-sans text-base",
    fontMono: "font-mono text-xs"
  }
};

function App() {
  // Lifting state up for Contact Modal & Active Color Theme
  const [showContactForm, setShowContactForm] = useState(false);
  const [themeKey, setThemeKey] = useState("midnightViolet");
  const theme = THEMES[themeKey];                              // set as bydefault theme

  return (
    <>
      {/* [MODIFIED] Dynamic theme background, text color, font family, and responsive padding */}
      <div className={`${theme.bg} ${theme.textPrimary} ${theme.fontBody} min-h-screen transition-colors duration-500 px-4 sm:px-8 md:px-12 py-6 md:py-10 overflow-x-hidden`}>
        {/* Container to center content with responsive spacing */}
        <div className="max-w-6xl mx-auto space-y-16 md:space-y-24">

          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
              <Route path='/' element={
                <>
                  <Header setShowContactForm={setShowContactForm} theme={theme} themeKey={themeKey} setThemeKey={setThemeKey} />
                  <About theme={theme} setShowContactForm={setShowContactForm} />
                  <Skills theme={theme} />
                  <Projects theme={theme} />
                  <Experience theme={theme} />
                  <Education theme={theme} />
                  <Contact showContactForm={showContactForm} setShowContactForm={setShowContactForm} theme={theme} />
                  <Footer setShowContactForm={setShowContactForm} theme={theme} />
                </>
              } />

              <Route path='/about' element={
                <>
                  <Header setShowContactForm={setShowContactForm} theme={theme} themeKey={themeKey} setThemeKey={setThemeKey} />
                  <About theme={theme} setShowContactForm={setShowContactForm} />
                  <Contact showContactForm={showContactForm} setShowContactForm={setShowContactForm} theme={theme} />
                  <Footer setShowContactForm={setShowContactForm} theme={theme} />
                </>
              } />

              <Route path='/skills' element={
                <>
                  <Header setShowContactForm={setShowContactForm} theme={theme} themeKey={themeKey} setThemeKey={setThemeKey} />
                  <Skills theme={theme} />
                  <Contact showContactForm={showContactForm} setShowContactForm={setShowContactForm} theme={theme} />
                  <Footer setShowContactForm={setShowContactForm} theme={theme} />
                </>
              } />

              <Route path='/experience' element={
                <>
                  <Header setShowContactForm={setShowContactForm} theme={theme} themeKey={themeKey} setThemeKey={setThemeKey} />
                  <Experience theme={theme} />
                  <Contact showContactForm={showContactForm} setShowContactForm={setShowContactForm} theme={theme} />
                  <Footer setShowContactForm={setShowContactForm} theme={theme} />
                </>
              } />

              <Route path='/projects' element={
                <>
                  <Header setShowContactForm={setShowContactForm} theme={theme} themeKey={themeKey} setThemeKey={setThemeKey} />
                  <Projects theme={theme} />
                  <Contact showContactForm={showContactForm} setShowContactForm={setShowContactForm} theme={theme} />
                  <Footer setShowContactForm= {setShowContactForm} theme={theme} />
                </>
              } />

              <Route path='/projects' element={
                <>
                  <Header setShowContactForm={setShowContactForm} theme={theme} themeKey={themeKey} setThemeKey={setThemeKey} />
                  <Projects theme={theme} />
                  <Contact showContactForm={showContactForm} setShowContactForm={setShowContactForm} theme={theme} />
                  <Footer setShowContactForm={setShowContactForm} theme={theme} />
                </>
              } />

              <Route path='/education' element={
                <>
                  <Header setShowContactForm={setShowContactForm} theme={theme} themeKey={themeKey} setThemeKey={setThemeKey} />
                  <Education theme={theme} />
                  <Contact showContactForm={showContactForm} setShowContactForm={setShowContactForm} theme={theme} />
                  <Footer setShowContactForm={setShowContactForm} theme={theme} />
                </>
              } />

              <Route path='/contact' element={
                <Contact showContactForm={true} setShowContactForm={setShowContactForm} theme={theme} />
              } />
            </Routes>
          </BrowserRouter>
        </div>
      </div>
    </>
  )
}

export default App
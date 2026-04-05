import { useState, useEffect, useRef } from "react";
import FilmsMenu from "./megaMenu/FilmsMenu";
import AparoopaMenu from "./megaMenu/AparoopaMenu";
import GeneralMenu from "./megaMenu/GeneralMenu";
import { useSelector, useDispatch } from 'react-redux'
import { updateLanguage } from "../redux_store/features/global_language/languageSlice";
import { toggleTheme } from "../redux_store/features/global_language/themeSlice";

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("films");
  const timeoutRef = useRef(null);

  const dispatch = useDispatch()
  const language = useSelector((state) => state.language.value)
  const theme = useSelector((state) => state.theme.value)

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsMegaOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsMegaOpen(false);
      setActiveCategory("films");
    }, 200);
  };

  // Apply theme class to html element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light-mode");
      root.classList.remove("dark-mode");
    } else {
      root.classList.add("dark-mode");
      root.classList.remove("light-mode");
    }
  }, [theme]);

  return (
    <nav className="sticky top-0 z-[100] bg-gray-950/85 backdrop-blur-2xl border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          <a href = "/">
            <img src = "/logo.png" style = {{height: "60px"}}/>
          </a>

          <div className="hidden md:flex items-center space-x-8">

            <a href="/" className="text-gray-300 hover:text-white">
              Home
            </a>

            <a href="/about" className="text-gray-300 hover:text-white">
              About
            </a>

            <div
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button className="text-gray-300 hover:text-white font-medium" style = {{display: "flex", alignItems: "center", gap: "4px"}}>
                ARTICLES
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
              </button>
            </div>
            <select onChange = {(event)=>dispatch(updateLanguage(event.target.value))} className="bg-transparent border border-gray-700 rounded px-2 py-1 text-gray-300">
              <option value = "english">English</option>
              <option value = "telugu">Telugu</option>
            </select>

            <a href="/contact" className="text-gray-300 hover:text-white">
              Contact
            </a>
            
            {/* Theme Toggle Button */}
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-lg border border-gray-700 hover:border-gray-500 hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-gray-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              ) : (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-gray-100">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>
          </div>

          

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-gray-300 hover:text-white"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`fixed left-0 top-16 w-full bg-neutral-900 border-t border-gray-800 shadow-2xl z-50 transition-all duration-300 ease-in-out ${
          isMegaOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-2"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex py-8">

            <div className="w-1/4 border-r border-gray-800 pr-6 space-y-3">

              <div
                onMouseEnter={() => setActiveCategory("films")}
                className={`px-4 py-3 rounded-lg cursor-pointer transition ${
                  activeCategory === "films"
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                Films
              </div>

              <div
                onMouseEnter={() => setActiveCategory("aparoopa")}
                className={`px-4 py-3 rounded-lg cursor-pointer transition ${
                  activeCategory === "aparoopa"
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                Aparoopa
              </div>

              <div
                onMouseEnter={() => setActiveCategory("general")}
                className={`px-4 py-3 rounded-lg cursor-pointer transition ${
                  activeCategory === "general"
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                General Article
              </div>
              <div
                onMouseEnter={() => setActiveCategory("others")}
                className={`px-4 py-3 rounded-lg cursor-pointer transition ${
                  activeCategory === "others"
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                Other Author Articles
              </div>

            </div>

            <div className="w-3/4 pl-8">
              {activeCategory === "films" && <FilmsMenu />}
              {activeCategory === "aparoopa" && <AparoopaMenu />}
              {activeCategory === "general" && <GeneralMenu />}
              {activeCategory === "others" && <GeneralMenu />}
            </div>

          </div>
        </div>
      </div>

      {isMobileOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 px-6 py-4 space-y-4">
          <a href="/" className="block text-gray-300 hover:text-white">
            Home
          </a>
          <a href="#" className="block text-gray-300 hover:text-white">
            Services
          </a>
          <a href="/articles" className="block text-gray-300 hover:text-white">
            Articles
          </a>
          <a href="/contact" className="block text-gray-300 hover:text-white">
            Contact
          </a>
          
          {/* Mobile Theme Toggle */}
          <button
            onClick={() => dispatch(toggleTheme())}
            className="flex items-center gap-2 text-gray-300 hover:text-white"
          >
            {theme === "light" ? (
              <>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
                Switch to Dark Mode
              </>
            ) : (
              <>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Switch to Light Mode
              </>
            )}
          </button>
        </div>
     )}
    </nav>
 );
}
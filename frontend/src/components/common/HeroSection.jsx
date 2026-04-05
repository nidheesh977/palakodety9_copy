import axios from "axios";
import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { useSelector } from 'react-redux'


const AUTOPLAY_DELAY = 5000;

export default function HeroSection() {
  const language = useSelector((state) => state.language.value)
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [direction, setDirection] = useState("next");
  const [animating, setAnimating] = useState(false);
  const [paused, setPaused] = useState(false);
  const [articles, setArticles] = useState([]);
  const timerRef = useRef(null);
  const total = articles.length;

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/highlights/carousal/`)
    .then(res => {
      setArticles(res.data.results?.map((item)=>item.card))
    })
  }, [])

  const goTo = useCallback(
    (index, dir = "next") => {
      if (animating || index === current) return;
      setDirection(dir);
      setPrev(current);
      setAnimating(true);
      setCurrent(index);
      setTimeout(() => {
        setPrev(null);
        setAnimating(false);
      }, 600);
    },
    [animating, current]
 );

  const next = useCallback(() => goTo((current + 1) % total, "next"), [current, goTo, total]);
  const prev_ = useCallback(() => goTo((current - 1 + total) % total, "prev"), [current, goTo, total]);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(next, AUTOPLAY_DELAY);
    return () => clearTimeout(timerRef.current);
  }, [current, paused, next]);


  return (
    <>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');

        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(60px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideOutLeft {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(-60px); }
        }
        @keyframes slideOutRight {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(60px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes progressBar {
          from { width: 0%; }
          to   { width: 100%; }
        }

        .slide-enter-next { animation: slideInRight 0.55s cubic-bezier(0.22,1,0.36,1) forwards; }
        .slide-enter-prev { animation: slideInLeft  0.55s cubic-bezier(0.22,1,0.36,1) forwards; }
        .slide-exit-next  { animation: slideOutLeft  0.55s cubic-bezier(0.22,1,0.36,1) forwards; }
        .slide-exit-prev  { animation: slideOutRight 0.55s cubic-bezier(0.22,1,0.36,1) forwards; }
        .fade-up          { animation: fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both; }
        .fade-up-d1       { animation: fadeUp 0.6s 0.1s cubic-bezier(0.22,1,0.36,1) both; }
        .fade-up-d2       { animation: fadeUp 0.6s 0.2s cubic-bezier(0.22,1,0.36,1) both; }
        .fade-up-d3       { animation: fadeUp 0.6s 0.3s cubic-bezier(0.22,1,0.36,1) both; }

        .progress-bar     { animation: progressBar ${AUTOPLAY_DELAY}ms linear forwards; }

        .thumb-img { transition: transform 0.4s ease, opacity 0.3s ease; }
        .thumb-img:hover { transform: scale(1.05); opacity: 1 !important; }
      `}</style>

      <section
        className="body-font bg-gray-950 backdrop-blur-2xl py-12 md:py-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        
        <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">

          
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1">
                Featured
              </p>
              <h2 className="hero-font text-2xl md:text-3xl text-white font-black">
                Highlights
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">
                {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-gray-900 preserve-dark" style={{ aspectRatio: "16/7" }}>

            <div className="relative w-full h-full">
              {articles.map((art, i) => {
                const isActive = i === current;
                const isExiting = i === prev;
                let cls = "absolute inset-0 pointer-events-none opacity-0";
                if (isActive)  cls = `absolute inset-0 ${direction === "next" ? "slide-enter-next" : "slide-enter-prev"}`;
                if (isExiting) cls = `absolute inset-0 ${direction === "next" ? "slide-exit-next"  : "slide-exit-prev"}`;

                return (
                  <div key={art.id} className={cls}>
                    
                    <img
                      src={art.image}
                      alt={language === "english"?art.title:art.title_telugu}
                      className="w-full h-full object-contain"
                    />
                    

                    {isActive && (
                      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
                        <div className="max-w-2xl">
                          <div className="flex items-center gap-3 mb-3 fade-up">
                            {art.tags.split(",").map((tag) => (
                              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border bg-white/10 text-white border-white/20 text-shadow`}>
                                {tag}
                              </span>
                            ))}
                            <span className="text-xs text-gray-300 text-shadow">{art.category.name}</span>
                            <span className="text-gray-400 text-xs text-shadow">·</span>
                            <span className="text-xs text-gray-300 text-shadow">{art.date}</span>
                          </div>

                          <h3 className="hero-font text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white font-black leading-tight mb-3 fade-up-d1 text-shadow-strong">
                            {language === "english"?art.title:art.title_telugu}
                          </h3>

                          <p className="text-gray-200 text-sm md:text-base leading-relaxed line-clamp-2 fade-up-d2 max-w-xl text-shadow">
                            {language === "english"?art.short_description:art.short_description_telugu}
                          </p>

                          <Link to = {`/apuroopa-chitralu/${art.id}`} className="mt-5 fade-up-d3 inline-flex items-center gap-2 bg-white text-gray-950 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gray-100  ">
                            Read Article
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                          </Link>
                        </div>
                      </div>
                   )}
                  </div>
               );
              })}
            </div>

            <button
              onClick={prev_}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-black/70  "
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-black/70  "
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>

            {!paused && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-10">
                <div key={`${current}-${paused}`} className="progress-bar h-full bg-white/60" />
              </div>
           )}
          </div>

          <div className="mt-4 grid grid-cols-5 gap-3">
            {articles.map((art, i) => (
              <button
                key={art.id}
                onClick={() => goTo(i, i > current ? "next" : "prev")}
                className={`preserve-dark relative rounded-xl overflow-hidden group focus:outline-none  ${
                  i === current
                    ? "ring-2 ring-white/60 ring-offset-2 ring-offset-gray-950"
                    : "ring-1 ring-white/10 hover:ring-white/30"
                }`}
                style={{ aspectRatio: "16/10" }}
              >
                <img
                  src={art.image}
                  alt={art.title}
                  className="thumb-img w-full h-full object-contain"
                  style={{ opacity: i === current ? 1 : 0.45 }}
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${i === current ? "opacity-100" : "opacity-70 group-hover:opacity-50"}`} />

                <div className="absolute bottom-0 left-0 right-0 p-2">
                  <p className={`text-xs font-medium leading-tight line-clamp-2 transition-colors duration-200 text-shadow ${i === current ? "text-white" : "text-gray-300 group-hover:text-gray-100"}`}>
                    {language === "english"?art.title:art.title_telugu}
                  </p>
                </div>

                {i === current && (
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-white" />
               )}
              </button>
           ))}
          </div>

          <div className="flex justify-center gap-2 mt-5 md:hidden">
            {articles.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > current ? "next" : "prev")}
                className={`rounded-full  ${
                  i === current ? "w-6 h-1.5 bg-white" : "w-1.5 h-1.5 bg-gray-600 hover:bg-gray-400"
                }`}
              />
           ))}
          </div>

        </div>
      </section>
    </>
 );
}
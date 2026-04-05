import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";


export default function HighlightedArticles() {
  const [hovered, setHovered] = useState(null);
  const [seriesList, setSeriesList] = useState([])
  const language = useSelector((state) => state.language.value)

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/highlights/highlighted-article/`)
    .then(res => {
      setSeriesList(res.data.results.map((article) => article.card))
      console.log(res.data.results.map((article) => article.card))
    })
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <section className="body-font bg-gray-900 backdrop-blur-2xl py-12 md:py-16">
        <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Section Header ── */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="hero-font text-2xl md:text-3xl text-white font-black">
                Highlighted Articles
              </h2>
            </div>

            <Link
              to="/articles"
              className="text-sm text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1.5 group"
            >
              Show All
              <svg
                className="group-hover:translate-x-1 transition-transform duration-200"
                width="14" height="14" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          {/* ── 3-col × 2-row Grid ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {seriesList.map((series) => (
              <Link to = {`/articles/${series.id}`}
                key={series.id}
                onMouseEnter={() => setHovered(series.id)}
                onMouseLeave={() => setHovered(null)}
                className={`group cursor-pointer rounded-2xl overflow-hidden border flex flex-col ${
                  hovered === series.id
                    ? "border-white/12 bg-white/[0.04]"
                    : "border-white/6 bg-white/[0.02]"
                }`}
              >
                {/* ── Image ── */}
                <div className="relative overflow-hidden preserve-dark" style={{ aspectRatio: "16/10" }}>
                  <img
                    src={series.image}
                    alt={series.title}
                    className="w-full h-full object-contain"
                    style={{
                      transform: hovered === series.id ? "scale(1.04)" : "scale(1)",
                      transition: "transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)",
                    }}
                  />

                  {/* Gradient overlay */}

                  {/* Tag badge — top left */}

                </div>
                <div className="flex flex-wrap gap-1 mt-3 ml-2">
                    {series.tags.split(",").map(tag => (
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border bg-white/10 text-gray-950 border-white/20 text-shadow`}>
                        {tag}
                      </span>
                    ))}
                </div>

                {/* ── Content ── */}
                <div className="p-4 flex flex-col gap-2 flex-1">
                  {/* Category */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-widest text-gray-600 font-medium">
                      {series.category?.name}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="hero-font text-base md:text-lg font-bold leading-snug"
                    style={{ color: hovered === series.id ? "#000000" : "#363636" }}
                  >
                    {language === "english"?series.title:series.title_telugu}
                  </h3>

                  <div className="flex items-center gap-2">
                    <span className="text-sm tracking-widest text-gray-500 font-medium">
                      {language === "english"?series.short_description:series.short_description_telugu}
                    </span>
                  </div>


                  {/* Footer: gradient bar + read link */}
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/6">
                    <div  />
                    <span
                      className="text-xs font-semibold"
                      style={{ color: hovered === series.id ? "#000000" : "#363636" }}
                    >
                      Read Article →
                    </span>
                  </div>
                </div>
              </Link>
           ))}
          </div>

        </div>
      </section>
    </>
 );
}
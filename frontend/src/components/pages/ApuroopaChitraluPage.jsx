import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios"
import { useSelector } from 'react-redux'

const ITEMS_PER_PAGE = 9;

const starIcon = (
  <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

export default function ArticlesPage() {
  const language = useSelector((state) => state.language.value)
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [hovered, setHovered] = useState(null);
  const [categories, setCategories] = useState([
    { id: "all", name: "All" },
  ])
  const [movies, setMovies] = useState([])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/articles/apuroopa-category/`)
    .then(res => {
      setCategories([{ id: "all", name: "All" }, ...res.data.results])
    })

    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/articles/apuroopa/`)
    .then(res => {
      console.log(res.data.results)
      setMovies(res.data.results)
    })
  }, [])

  const filtered = activeCategory === "all"
    ? movies
    : movies.filter((m) => m.category.id === activeCategory);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  function handleCategoryChange(id) {
    setActiveCategory(id);
    setVisibleCount(ITEMS_PER_PAGE);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <main className="body-font bg-gray-900 backdrop-blur-2xl min-h-screen py-12 md:py-16">
        <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">

          <div className = "flex justify-between items-center">
            <div className="mb-10">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1.5">Browse</p>
              <h1 className="hero-font text-3xl md:text-4xl text-white font-black">Apuroopa Chitralu</h1>
            </div>
            <div>
              <input type="text" placeholder = "Search name" name="" id="" style = {{border: "1px solid gray", padding: "5px 10px", borderRadius: "5px", marginRight: '5px'}} />
              <button style = {{padding: "5px 10px", borderRadius: "5px"}} className = "bg-rose-500 text-white border-transparent">Search</button>
            </div>
          </div>

          {/* ── Category Filter ── */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border  ${
                  activeCategory === cat.id
                    ? "bg-rose-500 text-white border-transparent"
                    : "bg-white/5 text-gray-400 border-white/8 hover:text-white hover:bg-white/10"
                }`}
              >
                {cat.name}
                {cat.id !== "all" && (
                  <span className={`ml-1.5 text-xs ${activeCategory === cat.id ? "text-white/70" : "text-gray-600"}`}>
                    {movies.filter((m) => m.category.name === cat.name).length}
                  </span>
               )}
              </button>
           ))}

            {/* Result count */}
            <span className="ml-auto self-center text-xs text-gray-600">
              {filtered.length} Apuroopa Chitralu
            </span>
          </div>

          {/* ── Movie Grid ── */}
          {visible.length === 0 ? (
            <div className="text-center py-24 text-gray-600 text-sm">No Articles found in this category.</div>
         ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((movie) => (
                <Link to = {`/apuroopa-chitralu/${movie.id}`}>
                <div
                  key={movie.id}
                  onMouseEnter={() => setHovered(movie.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={`flex flex-col rounded-2xl overflow-hidden border cursor-pointer ${
                    hovered === movie.id
                      ? "border-white/12 bg-white/[0.04]"
                      : "border-white/6 bg-white/[0.02]"
                  }`}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden preserve-dark" style={{ aspectRatio: "16/10" }}>
                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="w-full h-full object-contain"
                      style={{
                        transform: hovered === movie.id ? "scale(1.04)" : "scale(1)",
                        transition: "transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)",
                      }}
                    />

                    {/* Category badge */}

                    {/* Rating */}
                  </div>

                  <div className="mt-3 ml-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-gray-300 capitalize">
                      {movie.category.name}
                    </span>
                  </div>
                  {/* Content */}
                  <div className="flex flex-col gap-2 p-5 flex-1">

                    {/* Short tag + year */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-rose-400 font-medium"></span>
                      <span className="text-xs text-gray-600">{movie.date?movie.date.slice(0,4):""}</span>
                    </div>

                    {/* Title */}
                    <h3
                      className="hero-font text-lg font-bold leading-snug"
                      style={{ color: hovered === movie.id ? "#000" : "#414141" }}
                    >
                      {language === "english"?movie.title:movie.title_telugu}
                    </h3>
                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1">
                      {language === "english"?movie.short_description:movie.short_description_telugu}
                    </p>

                    {/* Read more */}
                    <div className="pt-3 mt-auto border-t border-white/6 flex items-center justify-between">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: hovered === movie.id ? "#000" : "#6b7280" }}
                      >
                        Read Article →
                      </span>
                    </div>
                  </div>
                </div>
                </Link>
                
             ))}
            </div>
         )}

          {/* ── Load More ── */}
          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setVisibleCount((c) => c + ITEMS_PER_PAGE)}
                className="px-8 py-3 rounded-xl border border-white/10 bg-white/5 text-sm text-gray-400 hover:text-white hover:bg-white/10 font-semibold"
              >
                Load More
              </button>
            </div>
         )}

        </div>
      </main>
    </>
 );
}
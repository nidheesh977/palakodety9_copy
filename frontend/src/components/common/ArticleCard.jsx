import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from 'react-redux'
import { Link } from "react-router-dom";




function TagBadge({ tag }) {
  return (
    <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border bg-white/10 text-white border-white/20 text-shadow`}>
      {tag}
    </span>
 );
}

function CardTagBadge({ tag }) {
  return (
    <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border bg-white/10 text-white border-white/20`}>
      {tag}
    </span>
 );
}

export default function LatestArticles() {
  const [hoveredSide, setHoveredSide] = useState(null);
  const language = useSelector((state) => state.language.value)
  const [featuredArticle, setFeaturedArticle] = useState({})
  const [sideArticles, setSideArticles] = useState([])
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/highlights/popular-film/`)
    .then(res => {
      const response = res.data.results.map(item=>item.card)
      if (response.length){
        setFeaturedArticle(response[0])
        setSideArticles(response.slice(1))
      }
    })
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }

        @keyframes shimmer {
          0%   { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        .featured-img-wrap { overflow: hidden; }
        .featured-img-wrap img {
          transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .featured-img-wrap:hover img { transform: scale(1.04); }

        .side-card-img {
          transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .side-card:hover .side-card-img { transform: scale(1.06); }

        .side-card {
          transition: background 0.25s ease, border-color 0.25s ease;
        }
        .read-more-arrow {
          transition: transform 0.2s ease;
        }
        .featured-cta:hover .read-more-arrow { transform: translateX(4px); }
      `}</style>

      <section className="body-font bg-gray-900 backdrop-blur-2xl py-12 md:py-20">
        <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-end justify-between mb-8 md:mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1.5">
                What's Hot
              </p>
              <h2 className="hero-font text-2xl md:text-3xl text-white font-black">
                Popular
              </h2>
            </div>
            <Link
                to="/films"
              className="hidden sm:inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-200 group"
            >
              View all films
              <svg
                className="read-more-arrow group-hover:translate-x-1 transition-transform duration-200"
                width="14" height="14" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">

            <Link to = {`/films/${featuredArticle.id}`}  className="w-full lg:w-[60%] group cursor-pointer preserve-dark">
              <div className="relative rounded-2xl overflow-hidden featured-img-wrap bg-gray-900 border border-solid border-white"
                style={{ aspectRatio: "4/3" }}>
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-contain"
                />
                  <div className="absolute top-4 left-4">
                    {featuredArticle.tags?.split(",").map(tag => (
                      <TagBadge tag={tag} />
                    ))}
                  </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-3 text-xs text-gray-300">
                    <span className="uppercase tracking-wider text-shadow">{featuredArticle.category?.name}</span>
                    <span className="text-gray-400 text-shadow">·</span>
                    <span className="text-shadow">{featuredArticle.date}</span>
                  </div>

                  <h3 className="hero-font text-xl sm:text-2xl md:text-3xl text-white font-black leading-tight mb-3 group-hover:text-gray-100 transition-colors text-shadow-strong">
                    {language==="english"?featuredArticle.title:featuredArticle.title_telugu}
                  </h3>

                  <p className="text-gray-200 text-sm leading-relaxed line-clamp-3 mb-5 max-w-lg text-shadow">
                    {language==="english"?featuredArticle.short_description:featuredArticle.short_description_telugu}
                  </p>

                  <div className="flex items-center justify-between">
                    {featuredArticle.author?
                    <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-rose-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {featuredArticle.author?.charAt(0)}
                        </div>
                        <span className="text-xs text-gray-400">{featuredArticle.author}</span>
                    </div>:<div></div>
                    }

                    <Link to = {`/films/${featuredArticle.id}`} className="featured-cta inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-white hover:text-gray-950 ">
                      Read Article
                      <svg className="read-more-arrow" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </Link>

            <div className="w-full lg:w-[40%] flex flex-col gap-4">
              {sideArticles.map((art, i) => (
                <Link to = {`/films/${art.id}`}
                  key={art.id}
                  onMouseEnter={() => setHoveredSide(art.id)}
                  onMouseLeave={() => setHoveredSide(null)}
                  className={`side-card flex gap-4 p-4 rounded-2xl border cursor-pointer ${
                    hoveredSide === art.id
                      ? "bg-white/5 border-white/10"
                      : "bg-white/[0.02] border-white/5"
                  }`}
                >
                  
                  <div
                    className="flex-shrink-0 rounded-xl overflow-hidden bg-gray-800"
                    style={{ width: "100px", height: "100px" }}
                  >
                    <img
                      src={art.image}
                      alt={art.title}
                      className="side-card-img w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex flex-col justify-between min-w-0 py-0.5 flex-1">
                    <div>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        {art.tags.split(",").map((tag) => 
                          <CardTagBadge tag={tag} />
                        )}
                        <span className="text-xs text-gray-600">{art.category?.name}</span>
                      </div>
                      <h4 className={`hero-font text-sm font-bold leading-snug line-clamp-2 transition-colors duration-200 ${
                        hoveredSide === art.id ? "text-white" : "text-gray-200"
                      }`}>
                        {language === "english"?art.title:art.title_telugu}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed mt-1.5 line-clamp-2">
                        {language === "english"?art.short_description:art.short_description_telugu}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2.5">
                      {art.author?
                        <div className="flex items-center gap-2">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 bg-gradient-to-br ${
                            i === 0 ? "from-sky-400 to-blue-600"
                            : i === 1 ? "from-amber-400 to-orange-500"
                            : "from-emerald-400 to-teal-600"
                          }`}>
                            {art.author.charAt(0)}
                          </div>
                          <span className="text-xs text-gray-500">{art.author}</span>
                        </div>
                        :<div></div>
                      }
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <span>{art.readTime}</span>
                        <span>·</span>
                        <span>{art.date.split(",")[0]}</span>
                      </div>
                    </div>
                  </div>
                </Link>
             ))}

              <Link
                to="/films"
                className="sm:hidden mt-1 inline-flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-200"
              >
                View all films →
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
 );
}
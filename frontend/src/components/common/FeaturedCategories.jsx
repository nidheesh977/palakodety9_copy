import { useState } from "react";
import { useNavigate } from "react-router-dom";


const allCategories = [
  {
    id: 1,
    name: "Films",
    description: "Reviews, deep dives & cinematic storytelling",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 3v18M17 3v18M3 7h4M3 12h18M3 17h4M17 17h4M17 7h4" />
      </svg>
    ),
    accent: "from-rose-500 to-orange-500",
    glow: "rgba(244,63,94,0.18)",
    count: "124 articles",
  },
  {
    id: 2,
    name: "CineKatha",
    description: "On this day in cinema history",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </svg>
    ),
    accent: "from-violet-500 to-blue-500",
    glow: "rgba(139,92,246,0.18)",
    count: "89 articles",
  },
  {
    id: 5,
    name: "Apuroopa Chitralu",
    description: "Rare finds and hidden cinematic gems",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path d="M12 3l3.09 6.26L22 10.27l-5 4.87 1.18 6.88L12 18.77l-6.18 3.25L7 15.14 2 10.27l6.91-1.01L12 3z" />
        <path d="M12 7l1.5 3h3.5l-2.5 2.5 1 3.5-3.5-2-3.5 2 1-3.5L7 10h3.5L12 7z" strokeOpacity="0.5" />
      </svg>
    ),
    accent: "from-pink-500 to-rose-400",
    glow: "rgba(236,72,153,0.18)",
    count: "31 articles",
  },
  {
    id: 3,
    name: "Articles",
    description: "Human tales behind the silver screen",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
    accent: "from-amber-500 to-yellow-400",
    glow: "rgba(245,158,11,0.18)",
    count: "67 articles",
  },
  {
    id: 4,
    name: "Oscar",
    description: "Faith, meaning & transcendence through art",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path d="M12 2l2 4 4 1-3 4 1 5-4-2-4 2 1-5-3-4 4-1 2-4z" />
        <path d="M8 22h8M10 18h4" />
      </svg>
    ),
    accent: "from-emerald-500 to-teal-400",
    glow: "rgba(16,185,129,0.18)",
    count: "43 articles",
  },
  {
    id: 6,
    name: "Film Personalities",
    description: "Culture, society & everyday perspectives",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    accent: "from-sky-500 to-cyan-400",
    glow: "rgba(14,165,233,0.18)",
    count: "58 articles",
  },
];
const INITIAL_VISIBLE = 4;

export default function FeaturedCategories() {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const visible = showAll ? allCategories : allCategories.slice(0, INITIAL_VISIBLE);
  const hiddenCount = allCategories.length - INITIAL_VISIBLE;

  const handleClick = (categoryName) => {
    if (categoryName === "Films") {
      navigate("/films");
    }
    else if (categoryName === "CineKatha") {
      navigate("/cine-katha");
    }
    else if (categoryName === "Articles") {
      navigate("/articles");
    }
    else if (categoryName === "Apuroopa Chitralu") {
      navigate("/apuroopa-chitralu");
    }
    else if (categoryName === "Film Personalities") {
      navigate("/film-personalities");
    }
    else if (categoryName === "Oscar") {
      navigate("/oscar");
    }
  };

  return (
    <section className="bg-gray-950/85 backdrop-blur-2xl py-12 md:py-16">
      <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1.5">
              Browse
            </p>
            <h2 className="text-2xl md:text-3xl text-white font-black">
              Featured Categories
            </h2>
          </div>

          <button
            onClick={() => setShowAll((p) => !p)}
            className="flex items-center gap-1.5 text-sm text-gray-400 font-medium"
          >
            {showAll ? "See Less" : `See More${hiddenCount > 0 ? ` +${hiddenCount}` : ""}`}
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visible.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleClick(cat.name)}
              className="flex flex-col justify-between p-5 md:p-6 rounded-lg border border-white/6 cursor-pointer overflow-hidden bg-[rgba(255,255,255,0.025)]"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.accent} flex items-center justify-center text-white shadow-lg`}
                >
                  {cat.icon}
                </div>

                
              </div>

              <div>
                <h3 className="text-lg font-bold leading-tight mb-1.5 text-gray-100">
                  {cat.name}
                </h3>

                <p className="text-gray-500 text-xs leading-relaxed mb-4">
                  {cat.description}
                </p>

                {/* <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">
                    {cat.count}
                  </span>
                </div> */}
              </div>
            </div>
         ))}
        </div>

      </div>
    </section>
 );
}
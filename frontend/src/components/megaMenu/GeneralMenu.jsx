import axios from "axios";
import { useEffect, useState } from "react";

export default function FilmsMenu() {
  const [activeSub, setActiveSub] = useState();

  const [movies, setMovies] = useState([])
  const [categories, setCategories] = useState([])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/highlights/megamenu-article/`)
    .then(res => {
      setMovies(res.data.articles)
      setCategories(res.data.categories)
      if (res.data.categories?.length){
        setActiveSub(res.data.categories[0])
      }
    })
  }, [])

  return (
    <>
    {
      categories.length?
      <>
          <div className="flex gap-0" style={{ height: "auto" }}>
            <div
              className="border-r border-white/10 pr-4 space-y-1 flex flex-col justify-start pt-1"
              style={{ width: "140px", flexShrink: 0 }}
            >
              {categories.map((cat) => (
                <div
                  key={cat}
                  onMouseEnter={() => setActiveSub(cat)}
                  className={`capitalize cursor-pointer text-sm font-medium px-3 py-2 rounded-md  ${
                    activeSub === cat
                      ? "bg-white/10 text-white"
                      : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                  }`}
                >
                  {cat}
                  {activeSub === cat && (
                    <span className="ml-1 text-xs text-blue-400">
                      {movies[cat].length}
                    </span>
                )}
                </div>
            ))}
            </div>

        
            <div className="flex-1 pl-5 space-y-4 pr-1">
              {movies[activeSub]?.map((movie, index) => (
                <a
                href = {`/articles/${movie.id}`}
                  key={index}
                  className="flex gap-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 p-3 rounded-xl  cursor-pointer group"
                >
                
                  <div
                    className="flex-shrink-0 overflow-hidden rounded-lg"
                    style={{ width: "52px", height: "72px" }}
                  >
                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                
                  <div className="flex flex-col justify-center min-w-0 gap-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-semibold text-white">
                        {movie.title}
                      </h4>
                      <span className="text-xs text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full">
                        {movie.short}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                      {movie.desc}
                    </p>
                  </div>
                </a>
            ))}
            <div style = {{textAlign: "right"}}>
              <a href = "/articles" style = {{color: "blue"}}>Show all</a>
            </div>
            </div>
        </div>
        </>
      :""
      }
      </>
 );
}
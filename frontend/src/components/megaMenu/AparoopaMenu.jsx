import axios from "axios";
import { useEffect, useState } from "react";

export default function AparoopaMenu() {

  const [aparoopaArticles, setAparoopaArticles] = useState([])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/highlights/megamenu-apuroopa/`)
    .then(res => {
      setAparoopaArticles(res.data)
    })
  }, [])
  return (
    <>
    <div className="grid grid-cols-2 gap-4 h-full overflow-y-auto pr-4">
      {aparoopaArticles.map((item, index) => (
        <a
        href = {`/apuroopa-chitralu/${item.id}`}
            key={index}
            className="flex gap-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 p-3 rounded-xl  cursor-pointer group"
          >
            <div
              className="flex-shrink-0 overflow-hidden rounded-lg"
              style={{ width: "52px", height: "72px" }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="flex flex-col justify-center min-w-0 gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-sm font-semibold text-white">
                  {item.title}
                </h4>
                <span className="text-xs text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full">
                  {item.shortDesc}
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>
          </a>
       ))}
      </div>
      <div style = {{textAlign: "right"}}>
        <a href = "/articles" style = {{color: "blue"}}>Show all</a>
      </div>
      </>
 );
}
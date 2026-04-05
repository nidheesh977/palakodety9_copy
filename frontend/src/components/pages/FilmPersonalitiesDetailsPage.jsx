import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

export default function FilmPersonalitiesDetailsPage() {
  const { id } = useParams();
  const [film, setFilm] = useState({})
  const [tags, setTags] = useState([])
  const language = useSelector((state) => state.language.value)

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/films/personalities/${id}`)
    .then(res => {
      setFilm(res.data)
      console.log(res.data)
      setTags(res.data.tags.split(","))
    })
  }, [id]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <main className="body-font bg-gray-900 min-h-screen py-16 text-white pt-24 md:pt-32">
        <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          
          <Link to="/film-personalities" className="inline-flex items-center text-sm text-gray-400 hover:text-white mb-8 transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Film Personalities
          </Link>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Column: Image */}
            <div className="w-full lg:w-5/12">
              <div className="rounded-2xl overflow-hidden shadow-2xl relative" style={{ aspectRatio: "2/3" }}>
                <img 
                  src={film.image} 
                  alt="Movie Poster" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Content */}
            <div className="w-full lg:w-7/12 flex flex-col justify-center">
              
              <h1 className="hero-font text-4xl md:text-5xl lg:text-6xl font-black mb-2 leading-tight">
                {language === "english" ? film.title:film.title_telugu}
              </h1>

              {film.personality_name?
                <div className="flex items-center gap-2.5 mb-8">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {film.personality_name?.charAt(0)}
                    </div>
                    <span className="text-xs text-gray-400">{film.personality_name}</span>
                </div>:<div></div>
              }

              <div className="flex flex-wrap items-center gap-3 mb-8">
                {tags.map((tag)=>{
                  return(
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wider uppercase">{tag}</span>
                  )
                })}
              </div>

              <div className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 space-y-4">
                {language === "english" ? <>
                  {film.description?.trim().split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph.trim()}</p>
                  ))}
                </>:<>
                  {film.description_telugu?.trim().split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph.trim()}</p>
                  ))}
                </>}
                
              </div>

              <div className="mt-auto">
                <a 
                  href={film.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-rose-600/30 hover:shadow-rose-500/40 w-full sm:w-auto"
                >
                  Link
                </a>
              </div>

            </div>
          </div>

        </div>
      </main>
    </>
  );
}

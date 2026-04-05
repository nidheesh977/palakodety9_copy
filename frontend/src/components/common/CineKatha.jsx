import axios from "axios";
import { useEffect, useState } from "react";

const getYear = (dateString) => (dateString ? new Date(dateString).getFullYear() : "N/A");

export default function CineKatha() {
  const [featured, setFeatured] = useState([]);
  const [sidebarItems, setSidebarItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_API}/api/highlights/cinekatha`)
      .then(res => {
        const data = res.data;
        if (data && data.length > 0) {
          // Initialize featured with the first two items
          // and sidebar with the rest
          setFeatured(data.slice(0, 2));
          setSidebarItems(data.slice(2));
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching CineKatha:", err);
        setLoading(false);
      });
  }, []); // Empty dependency array ensures this only runs once

  const handleSidebarClick = (clickedItem, index) => {
    // Shifting Logic:
    const oldFirst = featured[0];
    const oldSecond = featured[1];

    // Move clicked to 1st, 1st to 2nd
    setFeatured([clickedItem, oldFirst]);

    // Replace clicked item in sidebar with the old 2nd card
    const newSidebar = [...sidebarItems];
    if (oldSecond) {
        newSidebar[index] = oldSecond;
    } else {
        // If there was no 2nd card, just remove the clicked item
        newSidebar.splice(index, 1);
    }
    setSidebarItems(newSidebar);
  };

  if (loading) {
    return <div className="bg-gray-950 py-20 text-center text-gray-500">Loading History...</div>;
  }

  if (featured.length === 0) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font  { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeSlideUp 0.5s ease both; }

        .event-img { transition: transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94); }
        .event-img-wrap:hover .event-img { transform: scale(1.04); }

        .ck-divider {
          width: 1px;
          background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.1) 20%, rgba(255,255,255,0.1) 80%, transparent);
        }
      `}</style>

      <section className="body-font bg-gray-950 py-12 md:py-20 text-white">
        <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex items-center gap-3 mb-10 pb-6 border-b border-white/10">
            <div className="px-3 h-8 rounded-xl bg-rose-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold" style = {{color: "white"}}>CineKatha</span>
            </div>
            <h2 className="hero-font text-2xl md:text-3xl font-black tracking-tight">On This Day</h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">

            {/* Featured Columns (The two cards) */}
            {featured.map((event, idx) => (
              <div key={`${event.slug}-${idx}`} className="flex flex-col lg:flex-row gap-8 w-full lg:w-[36%]">
                <div className="w-full fade-in">
                  <p className="text-xs uppercase tracking-widest text-rose-500 font-bold mb-4">
                    {idx === 0 ? "Latest Selection" : "Previously Viewed"}
                  </p>
                  
                  <div className="relative rounded-xl overflow-hidden event-img-wrap bg-gray-900 mb-6 shadow-2xl shadow-black">
                    <img
                      src={event.image || "https://via.placeholder.com/800x500"}
                      alt={event.title}
                      className="event-img w-full object-contain"
                      style={{ aspectRatio: "16/10" }}
                    />
                    <div className="absolute top-4 left-4 bg-rose-600 text-gray-950 text-xs font-black px-3 py-1.5 rounded-md text-shadow">
                      {getYear(event.date)}
                    </div>
                  </div>

                  <h3 className="hero-font text-xl md:text-2xl font-bold mb-3 text-shadow">
                    {event.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                    {event.short_description}
                  </p>
                  <a href={`/cine-katha/${event.id}`} className="text-rose-500 hover:text-rose-400 text-sm font-bold inline-flex items-center gap-2 group">
                    Read more 
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
                {idx === 0 && featured.length > 1 && <div className="hidden lg:block ck-divider flex-shrink-0" />}
              </div>
            ))}

            {(featured.length > 0 && sidebarItems.length > 0) && <div className="hidden lg:block ck-divider flex-shrink-0" />}

            {/* Sidebar List */}
            <div className="w-full lg:w-[28%]">
              <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-6">More Events</p>
              <div className="space-y-2">
                {sidebarItems.map((event, i) => (
                  <div
                    key={`${event.slug}-${i}`}
                    onClick={() => handleSidebarClick(event, i)}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`flex items-center gap-4 px-4 py-4 rounded-xl cursor-pointer border transition-all duration-300 ${
                        hoveredIndex === i ? "bg-white/10 border-white/20 scale-[1.02]" : "bg-transparent border-transparent"
                    }`}
                  >
                    <div className="flex-shrink-0 bg-gray-800 text-gray-300 text-[10px] font-bold px-2 py-1 rounded border border-white/10">
                      {getYear(event.date)}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-bold truncate ${hoveredIndex === i ? "text-rose-400" : "text-gray-200"}`}>
                        {event.title}
                      </p>
                      <p className="text-[11px] text-gray-500 mt-0.5 uppercase tracking-tighter">
                        {event.event_type}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
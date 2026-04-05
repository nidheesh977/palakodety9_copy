
const author = {
  name: "Dr Palakodety Satyanarayana Rao",
  role: "Senior Film Critic & Cultural Writer",
  image: "/author.jpeg",

  title: "Storytelling is the oldest form of human connection — cinema just gave it a heartbeat.",

  subtitle1: {
    heading: "",
    text: "Dr Palakodety Satyanarayana Rao has been working for Eenadu media group for the past 49 years (including 18 years in Eenadu, a leading Telugu news paper and 31 years for ETV, a leading TV channel). He has been a Creative Director for TV 5 News.Several of his novels and short stories have won many prestigious awards.Dr Rao is a Ph.D (Doctorate) from the Potti Sriramulu University for his thesis titled “Influence of Hollywood on Indian Film Narratology – A Comparative Study of Hindi and Telugu Films”.",
  },

  subtitle2: {
    heading: "",
    text: "His love for cinema is also demonstrated in his critically acclaimed “Bollywood Classics”, “Hollywood Classics”, a series of books on select iconic Bollywood and Hollywood films respectively. Dr Rao has acted as a judge for the Telugu section of the popular “Filmfare” awards in 2007. He is the proud recipient of “Bhasha Puraskaram” from the Govt of Andhra Pradesh. In addition to books on movies, Dr Rao has published 35 other books on various subjects. Dr Rao currently spends his time writing and directing the series “Apuroopa Chitralu” (445 episodes broadcast till June 2025) and “Cinekatha” (2800 episodes broadcast till June 2025) for ETV Cinema channel.",
  },

};
// ============================================================

export default function AuthorIntro() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <section className="body-font bg-gray-950/85 backdrop-blur-2xl py-12 md:py-16">
        <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col lg:flex-row rounded-2xl overflow-hidden border border-white/8 bg-white/[0.02]">

            {/* ── LEFT: Image (50%) ── */}
            <div className="w-full lg:w-1/2 relative preserve-dark" style={{ minHeight: "340px" }}>
              <img
                src={author.image}
                alt={author.name}
                className="w-full h-full object-cover object-left absolute inset-0"
                style={{ minHeight: "340px" }}
              />
              {/* bottom fade into card bg */}

              {/* Name overlay on image — mobile only */}
              <div className="absolute bottom-0 left-0 right-0 p-5 lg:hidden">
                <p className="text-xs uppercase tracking-[0.2em] text-rose-400 font-semibold mb-1">Author</p>
                <h3 className="hero-font text-2xl text-white font-black">{author.name}</h3>
                <p className="text-gray-300 text-sm mt-0.5">{author.role}</p>
              </div>
            </div>

            {/* ── RIGHT: Content (50%) ── */}
            <div className="w-full lg:w-1/2 flex flex-col justify-between p-7 md:p-10 gap-6">

              {/* Name — desktop only */}
              <div className="hidden lg:block">
                <p className="text-xs uppercase tracking-[0.2em] text-rose-400 font-semibold mb-2">Author</p>
                <h3 className="hero-font text-3xl text-white font-black leading-tight">{author.name}</h3>
                <p className="text-gray-400 text-sm mt-1.5">{author.role}</p>
              </div>


              {/* Subtitle 1 */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-1.5 flex items-center gap-2">
                  <span className="w-4 h-0.5 bg-rose-500 inline-block rounded-full" />
                  {author.subtitle1.heading}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {author.subtitle1.text}
                </p>
              </div>

              {/* Subtitle 2 */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-1.5 flex items-center gap-2">
                  <span className="w-4 h-0.5 bg-rose-500 inline-block rounded-full" />
                  {author.subtitle2.heading}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {author.subtitle2.text}
                </p>
              </div>

              
            </div>
          </div>

        </div>
      </section>
    </>
 );
}
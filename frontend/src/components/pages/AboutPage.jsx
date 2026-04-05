import React from "react";

export default function AboutPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <main className="body-font bg-gray-900 backdrop-blur-2xl min-h-screen py-12 md:py-16">
        <div style={{ maxWidth: "1200px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ── Page Header ── */}
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-rose-500 font-semibold mb-2">About Author</p>
            <h1 className="hero-font text-4xl md:text-5xl lg:text-6xl text-white font-black leading-tight max-w-3xl">
              Dr Palakodety Satyanarayana Rao
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* ── Text Content ── */}
            <div className="space-y-8">
              <section>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Dr Palakodety Satyanarayana Rao has been working for Eenadu media group for the past 49 years (including 18 years in Eenadu, a leading Telugu news paper and 31 years for ETV, a leading TV channel). He has been a Creative Director for TV 5 News.Several of his novels and short stories have won many prestigious awards.Dr Rao is a Ph.D (Doctorate) from the Potti Sriramulu University for his thesis titled “Influence of Hollywood on Indian Film Narratology – A Comparative Study of Hindi and Telugu Films”. 
                </p>
              </section>

              <section>
                <p className="text-gray-400 leading-relaxed text-lg">
                  His love for cinema is also demonstrated in his critically acclaimed “Bollywood Classics”, “Hollywood Classics”, a series of books on select iconic Bollywood and Hollywood films respectively. Dr Rao has acted as a judge for the Telugu section of the popular “Filmfare” awards in 2007. He is the proud recipient of “Bhasha Puraskaram” from the Govt of Andhra Pradesh. In addition to books on movies, Dr Rao has published 35 other books on various subjects.
                </p>
              </section>

              <section>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Dr Rao currently spends his time writing and directing the series “Apuroopa Chitralu” (500+ episodes broadcast till March 2026) and “Cinekatha” (3020 episodes broadcast till March 2026) for ETV Cinema channel.
                </p>
              </section>
            </div>

            {/* ── Decorative Elements / Image ── */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden preserve-dark shadow-2xl" style={{ aspectRatio: "4/5" }}>
                <img 
                  src="/author.jpeg" 
                  alt="Cinema background" 
                  className="w-full h-full object-cover object-left"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent " />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="hero-font text-2xl text-white font-black italic">
                    "Movies touch our hearts and awaken our vision, and change the way we see things."
                  </p>
                  <p className="text-rose-400 text-sm mt-2 font-semibold">— Martin Scorsese</p>
                </div>
              </div>

              {/* Stats / Numbers */}
              {/* <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-6 rounded-xl border border-white/10 bg-white/[0.05] text-center">
                  <p className="text-3xl font-black text-rose-500">500+</p>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Articles Published</p>
                </div>
                <div className="p-6 rounded-xl border border-white/10 bg-white/[0.05] text-center">
                  <p className="text-3xl font-black text-rose-500">10k</p>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Monthly Readers</p>
                </div>
              </div> */}
            </div>

          </div>

          {/* ── Call to Action ── */}
          <div className="mt-16 text-center py-12 border-t border-white/10">
            <h2 className="hero-font text-3xl text-white font-black mb-6">Want to Collaborate?</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Whether you’re a fellow critic, a filmmaker, or a brand that loves cinema as much as we do, we’d love to hear from you.
            </p>
            <a href = "mailto:dr.palakodety@gmail.com" className="bg-rose-500 text-white font-bold px-8 py-3 rounded-full hover:bg-rose-600">
              Get in Touch
            </a>
          </div>

        </div>
      </main>
    </>
  );
}

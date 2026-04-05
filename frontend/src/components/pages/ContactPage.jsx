import React from "react";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/satyanarayanarao.palakodety.3/about/",
    icon: (
      <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "https://x.com/palakodety9",
    icon: (
      <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <main className="body-font bg-gray-900 backdrop-blur-2xl min-h-screen py-12 md:py-24">
        <div style={{ maxWidth: "1000px" }} className="mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ── Page Header ── */}
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-rose-500 font-semibold mb-2">Connect With Me</p>
            <h1 className="hero-font text-4xl md:text-5xl lg:text-6xl text-white font-black leading-tight">
              Get in Touch
            </h1>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
              Have questions about cinema, collaboration ideas, or just want to share your thoughts? I'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* ── Contact Details ── */}
            <div className="space-y-10">
              <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
                <h3 className="hero-font text-2xl text-white font-bold mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 shrink-0">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold">Email Us</p>
                      <a href="mailto:dr.palakodety@gmail.com" className="text-lg text-white hover:text-rose-400 transition-colors">
                        dr.palakodety@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 shrink-0">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold">Location</p>
                      <p className="text-lg text-white">
                        Hyderabad, India
                      </p>
                    </div>
                  </div> */}
                </div>

                <div className="mt-10 pt-10 border-t border-white/5">
                  <h4 className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-4">Follow Me</h4>
                  <div className="flex gap-4">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-rose-500/20 hover:border-rose-500/30 transition-all"
                        aria-label={s.label}
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── Decorative / Author Info ── */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative h-full rounded-2xl overflow-hidden bg-gray-950 border border-white/10">
                <img 
                  src="/author.jpeg" 
                  alt="Dr Palakodety Satyanarayana Rao" 
                  className="w-full h-64 object-cover object-left"
                />
                <div className="p-8">
                  <h3 className="hero-font text-2xl text-white font-bold mb-2">Dr Palakodety Satyanarayana Rao</h3>
                  <p className="text-rose-500 font-medium mb-4">Author & Creative Director</p>
                  <p className="text-gray-400 leading-relaxed">
                    Creative Director for TV 5 News with over 49 years of experience in Eenadu media group. A passionate cinema researcher and multi-award winning author.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* ── Bottom Section ── */}
          {/* <div className="mt-20 text-center">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-rose-500/20 to-purple-500/20 border border-white/10">
               <p className="px-6 py-2 text-sm text-gray-300">
                 Responses typically within 24-48 hours
               </p>
            </div>
          </div> */}

        </div>
      </main>
    </>
  );
}

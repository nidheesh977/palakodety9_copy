import { useState } from "react";

// ============================================================
// 🔹 EDITABLE: Footer data
// ============================================================
const brand = { name: "CineKatha" };

const navLinks = [
  { label: "About",          href: "/about" },
  { label: "Contact",        href: "/contact" },
  // { label: "Privacy Policy", href: "#" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/satyanarayanarao.palakodety.3/about/",
    icon: (
      <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
   ),
  },
  
  {
    label: "Twitter / X",
    href: "https://x.com/palakodety9",
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
      </svg>
   ),
  },
];
// ============================================================

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        .hero-font { font-family: 'Playfair Display', serif; }
        .body-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <footer className="body-font bg-gray-950/85 backdrop-blur-2xl border-t border-white/8">

        {/* ── Main Footer Content ── */}
        <div style={{ maxWidth: "900px" }} className="mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:justify-between gap-10 items-center">

            {/* ── LEFT: Logo + Newsletter ── */}
            <div className="flex flex-col gap-3 w-full md:w-auto" style={{ maxWidth: "340px" }}>
              <img src = "/logo.png" width = "100px"/>
              <ul className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-gray-400 hover:text-white">
                      {link.label}
                    </a>
                  </li>
               ))}
              </ul>
            </div>

            {/* ── RIGHT: Nav links + Social icons ── */}
            <div className="flex flex-col items-start gap-4">

              {/* Nav links — all left-aligned, same starting position */}
              

              {/* Social icons */}
              <h3 className = "text-lg font-bold">Social media links:</h3>
              <div className="flex items-center gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target = "_blank"
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 hover:border-white/15"
                  >
                    {s.icon}
                  </a>
               ))}
              </div>

            </div>

          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="border-t border-white/6">
          <div style={{ maxWidth: "900px" }} className="mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} palakodety9. All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              Developed by Figrz creative labs
            </p>
          </div>
        </div>

      </footer>
    </>
 );
}
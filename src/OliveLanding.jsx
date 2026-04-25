import { useEffect, useState } from "react";

// ── Tailwind config note ──────────────────────────────────────────────────────
// Add the following to your tailwind.config.js:
//
// theme: {
//   extend: {
//     fontFamily: {
//       sans:  ['DM Sans', 'sans-serif'],
//       serif: ['DM Serif Display', 'serif'],
//     },
//     colors: {
//       olive: {
//         50:  '#f2f6ee', 100: '#e4eddc', 200: '#c8dab8',
//         300: '#a0c075', 400: '#7ab648', 500: '#5e9a34',
//         600: '#4a7c2a', 700: '#3a6020', 800: '#2d4a18',
//         900: '#1e3412', 950: '#142210',
//       },
//     },
//     keyframes: {
//       fadeUp: {
//         '0%':   { opacity: '0', transform: 'translateY(22px)' },
//         '100%': { opacity: '1', transform: 'translateY(0)' },
//       },
//       float: {
//         '0%,100%': { transform: 'translateY(0px)' },
//         '50%':     { transform: 'translateY(-8px)' },
//       },
//     },
//     animation: {
//       'fade-up-0': 'fadeUp 0.6s ease both',
//       'fade-up-1': 'fadeUp 0.6s 0.10s ease both',
//       'fade-up-2': 'fadeUp 0.6s 0.20s ease both',
//       'fade-up-3': 'fadeUp 0.6s 0.30s ease both',
//       'fade-up-4': 'fadeUp 0.6s 0.42s ease both',
//       float:       'float 3.6s ease-in-out infinite',
//     },
//   },
// }
//
// Also add this to your index.html <head>:
// <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=DM+Serif+Display&display=swap" rel="stylesheet"/>
// ─────────────────────────────────────────────────────────────────────────────

// ── Avatar data ───────────────────────────────────────────────────────────────
const AVATARS = [
  { bg: "#c4a882", fill: "#9a7855" },
  { bg: "#a0c49a", fill: "#5a8c52" },
  { bg: "#d4a090", fill: "#a06060" },
  { bg: "#a8c4d8", fill: "#5a82a0" },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function Avatar({ bg, fill, size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="15" r="15" fill={bg} />
      <circle cx="15" cy="12" r="5.5" fill={fill} />
      <ellipse cx="15" cy="26" rx="9" ry="6" fill={fill} />
    </svg>
  );
}

function OliveLogo() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="24" rx="10" ry="12.5" fill="#7ab648" />
      <ellipse cx="17" cy="19" rx="3" ry="4" fill="#a8d870" opacity=".4" />
      <path d="M20 11.5 C21 7 27 5 29.5 7" stroke="#4a7c2a" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="27" cy="7.5" rx="3" ry="1.8" fill="#7ab648" transform="rotate(-30 27 7.5)" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="17" height="20" viewBox="0 0 17 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.47 10.56c-.02-2.1 1.72-3.12 1.8-3.17-0.98-1.44-2.52-1.63-3.06-1.65-1.31-.13-2.56.77-3.22.77-.67 0-1.7-.75-2.79-.73-1.44.02-2.77.84-3.51 2.13-1.5 2.6-.38 6.45 1.07 8.56.72 1.03 1.57 2.19 2.69 2.15 1.08-.04 1.49-.7 2.79-.7 1.31 0 1.68.7 2.82.68 1.16-.02 1.89-1.05 2.6-2.09.82-1.19 1.16-2.35 1.18-2.41-.03-.01-2.36-.9-2.37-3.54z" />
      <path d="M11.27 4.14c.6-.72 1-1.72.89-2.72-.86.04-1.9.57-2.51 1.28-.55.63-1.03 1.65-.9 2.62.95.07 1.92-.48 2.52-1.18z" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 13.5S1 9 1 4.5A3.5 3.5 0 0 1 8 2.9 3.5 3.5 0 0 1 15 4.5C15 9 8 13.5 8 13.5z" stroke="#ccc" strokeWidth="1.3" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="3" r="1.8" stroke="#ccc" strokeWidth="1.2" />
      <circle cx="12" cy="12" r="1.8" stroke="#ccc" strokeWidth="1.2" />
      <circle cx="3" cy="7.5" r="1.8" stroke="#ccc" strokeWidth="1.2" />
      <path d="M4.7 6.6l5.6-2.8M4.7 8.4l5.6 2.8" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// ── Product SVGs ──────────────────────────────────────────────────────────────

function BagelCard({ w = 90, h = 86 }) {
  return (
    <svg viewBox="0 0 90 86" width={w} height={h} xmlns="http://www.w3.org/2000/svg">
      <rect width="90" height="86" fill="#ddd0bc" />
      <rect x="18" y="16" width="54" height="56" rx="9" fill="#c8a870" />
      <rect x="22" y="20" width="46" height="48" rx="7" fill="#d4b888" />
      <ellipse cx="45" cy="36" rx="15" ry="11" fill="#b89060" opacity=".7" />
      <ellipse cx="45" cy="36" rx="8.5" ry="6" fill="#8a6038" opacity=".55" />
      <rect x="24" y="52" width="42" height="16" rx="4" fill="#e8d4a0" />
      <text x="45" y="62" textAnchor="middle" fontSize="6.5" fill="#7a5828" fontFamily="sans-serif" fontWeight="bold">PLAIN</text>
      <text x="45" y="71" textAnchor="middle" fontSize="5.5" fill="#9a7040" fontFamily="sans-serif">BAGELS</text>
    </svg>
  );
}

function GreenProduct({ w = 76, h = 76 }) {
  return (
    <svg viewBox="0 0 76 76" width={w} height={h} xmlns="http://www.w3.org/2000/svg">
      <rect width="76" height="76" fill="#d8e4d0" />
      <circle cx="38" cy="36" r="20" fill="#b0c8a8" opacity=".6" />
      <circle cx="38" cy="36" r="12" fill="#88a880" opacity=".45" />
    </svg>
  );
}

function TanProduct({ w = 76, h = 76 }) {
  return (
    <svg viewBox="0 0 76 76" width={w} height={h} xmlns="http://www.w3.org/2000/svg">
      <rect width="76" height="76" fill="#e8e0d4" />
      <rect x="16" y="16" width="44" height="44" rx="9" fill="#c8c0b0" opacity=".5" />
    </svg>
  );
}

function ProductThumb() {
  return (
    <svg viewBox="0 0 52 66" width="52" height="66" xmlns="http://www.w3.org/2000/svg">
      <rect width="52" height="66" fill="#dcc8b0" rx="6" />
      <rect x="8" y="10" width="36" height="44" rx="5" fill="#c8a870" />
      <ellipse cx="26" cy="28" rx="12" ry="9" fill="#9a7040" opacity=".65" />
      <rect x="10" y="46" width="32" height="8" rx="3" fill="#e0c890" />
      <text x="26" y="53" textAnchor="middle" fontSize="5.2" fill="#7a5020" fontFamily="sans-serif" fontWeight="bold">ORGANIC</text>
    </svg>
  );
}

// ── Phone Mockup ──────────────────────────────────────────────────────────────

function PhoneMockup() {
  return (
    <div className="relative flex justify-center animate-fade-up-4 animate-float">
      {/* ghost bleed — left */}
      <div className="absolute top-36 -left-8 w-14 h-20 rounded-2xl bg-white/40 shadow-sm opacity-30 hidden sm:block" />
      {/* ghost bleed — right */}
      <div className="absolute top-36 -right-8 w-14 h-20 rounded-2xl bg-white/40 shadow-sm opacity-20 hidden sm:block" />

      {/* phone shell */}
      <div
        className="relative bg-white overflow-hidden"
        style={{
          width: 278,
          borderRadius: 46,
          border: "8px solid #e2e2e2",
          boxShadow:
            "0 0 0 1px rgba(0,0,0,.05), 0 28px 80px rgba(30,58,30,.22), inset 0 0 0 1px rgba(255,255,255,.7)",
        }}
      >
        {/* Dynamic island */}
        <div className="mx-auto mt-3 bg-black rounded-2xl" style={{ width: 96, height: 26 }} />

        {/* Product strip */}
        <div className="flex gap-2 px-3.5 pt-3 pb-2">
          <div className="rounded-xl overflow-hidden shrink-0">
            <BagelCard />
          </div>
          <div className="rounded-xl overflow-hidden shrink-0 opacity-35 self-center">
            <GreenProduct />
          </div>
          <div className="rounded-xl overflow-hidden shrink-0 opacity-25 self-center">
            <TanProduct />
          </div>
        </div>

        {/* Scroll indicator dots */}
        <div className="flex justify-center gap-1 pb-2">
          <div className="h-1.5 rounded-full bg-gray-400" style={{ width: 14 }} />
          <div className="h-1.5 w-1.5 rounded-full bg-gray-200" />
          <div className="h-1.5 w-1.5 rounded-full bg-gray-200" />
        </div>

        {/* Separator */}
        <div className="h-px bg-gray-100 mb-2.5" />

        {/* Product info row */}
        <div className="flex gap-2.5 px-3.5 pb-2.5 items-start">
          <div className="rounded-lg overflow-hidden shrink-0">
            <ProductThumb />
          </div>
          <div className="flex-1 pt-0.5">
            <p className="text-sm font-bold text-gray-900 leading-tight">Organic Bagels</p>
            <p className="text-xs text-gray-400 mt-0.5 mb-2">Killer Dave's</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <div>
                  <span className="text-sm font-bold text-gray-900 leading-none">43/100</span>
                  <span className="block text-xs text-gray-400 leading-none mt-0.5">Avoid</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <HeartIcon />
                <ShareIcon />
              </div>
            </div>
          </div>
        </div>

        {/* Oliver Says */}
        <div className="mx-3 mb-2.5 bg-gray-50 rounded-2xl p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-base">🫒</span>
            <span className="text-xs font-bold text-gray-900">Oliver Says:</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            "This bread's low score mainly comes from the use of organic expeller pressed
            canola oil, which is a type of seed oil that can be harmful, along with the
            presence of organic cane sugar, which is a processed sugar that doesn't align
            with your goal of minimizing processed foods for your family."
          </p>
        </div>

        {/* Breakdown */}
        <div className="px-3.5 py-2.5 border-t border-gray-100 text-sm font-bold text-gray-900">
          Breakdown
        </div>
      </div>
    </div>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Solutions", drop: true },
  { label: "Features" },
  { label: "Pricing" },
  { label: "Blog", drop: true },
  { label: "Restaurants" },
  { label: "Food", drop: true },
];

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-10 h-16 bg-[#eef3ea] sticky top-0 z-50">
      {/* Logo */}
      <a href="#" className="flex items-center gap-1 no-underline">
        <OliveLogo />
        <span
          className="font-bold text-2xl text-olive-400 tracking-tight"
          style={{ letterSpacing: "-0.03em" }}
        >
          live
        </span>
      </a>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-0.5 list-none m-0 p-0">
        {NAV_LINKS.map(({ label, drop }) => (
          <li key={label}>
            <a
              href="#"
              className="flex items-center gap-1 text-[14.5px] font-medium text-olive-950 px-3 py-1.5 rounded-lg transition-colors no-underline hover:bg-olive-100/60 hover:text-olive-700"
            >
              {label}
              {drop && <ChevronDown />}
            </a>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button className="text-[14.5px] font-medium text-olive-950 px-4 py-2 rounded-lg hover:bg-olive-100/60 transition-colors">
          Sign in
        </button>
        <button
          className="flex items-center gap-2 text-[14.5px] font-semibold text-white px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
          style={{ background: "#1e3412", boxShadow: "0 2px 12px rgba(30,52,18,.25)" }}
        >
          Get Olive <span className="text-base leading-none">→</span>
        </button>
      </div>
    </nav>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function OliveLanding() {
  return (
    <div className="min-h-screen bg-[#eef3ea]">
      <Navbar />

      <section className="flex flex-col items-center text-center px-5 pt-14 pb-0">

        {/* Social proof */}
        <div className="flex items-center gap-0 mb-7 animate-fade-up-0">
          <div className="flex">
            {AVATARS.map((av, i) => (
              <div
                key={i}
                className="rounded-full overflow-hidden border-[2.5px] border-[#eef3ea] shrink-0"
                style={{ width: 30, height: 30, marginRight: i < AVATARS.length - 1 ? -8 : 0 }}
              >
                <Avatar {...av} />
              </div>
            ))}
            {/* +1 overflow avatar */}
            <div
              className="rounded-full border-[2.5px] border-[#eef3ea] flex items-center justify-center text-xs font-bold shrink-0"
              style={{ width: 30, height: 30, background: "#e0d4bc", color: "#9a8060" }}
            >
              +
            </div>
          </div>
          <span className="ml-4 text-sm font-medium text-olive-600">
            Trusted by thousands of healthy families
          </span>
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up-1 mb-5 text-olive-950"
          style={{
            fontFamily: "DM Serif Display, serif",
            fontSize: "clamp(40px, 5.6vw, 66px)",
            lineHeight: 1.07,
            letterSpacing: "-0.025em",
            maxWidth: 640,
          }}
        >
          The Safest Way to
          <br />
          Shop for Groceries
        </h1>

        {/* Subtext */}
        <p
          className="animate-fade-up-2 text-olive-600 mb-9"
          style={{ fontSize: 16.5, lineHeight: 1.68, maxWidth: 400 }}
        >
          Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from
          Your Family's Diet and Get Expert-Backed Food Insights
        </p>

        {/* Download CTA */}
        <button
          className="animate-fade-up-3 flex items-center gap-2.5 text-white font-semibold text-base px-8 py-4 rounded-full mb-14 transition-all hover:-translate-y-0.5 active:scale-95"
          style={{
            background: "#1e3412",
            boxShadow: "0 6px 24px rgba(30,52,18,.28)",
            letterSpacing: "-0.01em",
          }}
        >
          <AppleIcon />
          Download for iOS
        </button>

        {/* Phone */}
        <PhoneMockup />
      </section>
    </div>
  );
}

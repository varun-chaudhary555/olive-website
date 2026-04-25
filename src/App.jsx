import React from "react";
import { FaChevronDown } from "react-icons/fa";

function App() {
  return (
    <div className="bg-[#f3f5f3] min-h-screen font-sans">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5">
        <div className="-mt-16 h-6 w-24 mix-blend-multiply font-bold text-green-800"><img src="https://justingredients.com/cdn/shop/files/website_4_8920b58e-e239-4dbd-acdd-42afa1e19aa5.png?v=1744141347&width=1920" alt="" /></div>

        <ul className="hidden md:flex gap-12 text-gray-700 items-center">
  <li className="flex items-center gap-1">
    Solutions <FaChevronDown className="text-xs mt-1" />
  </li>

  <li>Features</li>
  <li>Pricing</li>

  <li className="flex items-center gap-1">
    Blog <FaChevronDown className="text-xs mt-1" />
  </li>

  <li>Restaurants</li>

  <li className="flex items-center gap-1">
    Food <FaChevronDown className="text-xs mt-1" />
  </li>
</ul>

        <div className="flex items-center gap-4">
          <button className="text-gray-700">Sign in</button>
          <button className="bg-[#253612] text-white px-5 py-3 rounded-full hover:bg-green-900 transition">
            Get Olive →
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto px-4 mt-10">
        
        {/* Social Proof */}
        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="flex -space-x-3">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
            <img src="https://randomuser.me/api/portraits/women/44.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
            <img src="https://randomuser.me/api/portraits/men/45.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
            <div className="w-8 h-8 rounded-full text-gray-800 text-xs flex items-center justify-center border-2 border-white font-semibold">
  3K+
</div>
          </div>
          <p className="text-gray-500 text-sm">
            Trusted by thousands of healthy families
          </p>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-[#253612] leading-tight">
          The Safest Way to <br /> Shop for Groceries
        </h1>

        {/* Subtext */}
        <p className="text-gray-600 mt-4 max-w-xl text-lg mx-auto">
          Use the Olive Food Scanner App to Instantly Eliminate <br />
           Harmful Ingredients from Your Family's Diet and Get <br /> Expert-Backed Food Insights
        </p>

        {/* CTA */}
        <button className="mt-6 bg-[#253612] text-white px-6 py-2.5 rounded-full shadow hover:bg-green-900 transition">
           Download for iOS
        </button>

        {/* neeche */}
        <div className="relative flex justify-center mt-20">

  {/* Phone */}
  <div className="relative w-[300px] rounded-t-[55px] bg-gray-300 p-[8px] shadow-[0_30px_90px_rgba(0,0,0,0.1)]">

    {/* Screen */}
    <div className="bg-white rounded-t-[48px] overflow-hidden relative">

      {/* Notch */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[110px] h-[30px] bg-black rounded-full flex items-center justify-end pr-2">
        <div className="w-4 h-4 bg-gray-800 rounded-full"></div>
      </div>

      {/* Top image (MAIN DIFFERENCE) */}
      <div className="pt-14 px-4">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRogQ2q6scBvMzJLBBoPdlJIvmucF3lquRYXg&s"
          className="w-40 ml-10 h-[120px] object-cover rounded-2xl"
        />
      </div>

      {/* Small divider line */}
      <div className="flex justify-center mt-2 mb-3">
        <div className="w-10 h-1 bg-gray-200 rounded-full"></div>
      </div>

      {/* Title */}
      <div className="px-5 text-center">
        <h2 className="text-[16px] font-semibold text-gray-900 leading-snug">
          Fig and Olive Crackers, Fig and Olive
        </h2>

        <p className="text-xs text-gray-400 mt-1">
          Lesley Stowe
        </p>
      </div>

      {/* Product row */}
      <div className="flex items-center justify-between px-5 mt-4">

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQRU-TyRWIO3V0dz8qv6q8khNy94ESdOTl2g&s"
          className="rounded-md h-14"
        />

        <div className="flex items-center gap-5">

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>

            <div>
              <p className="text-sm font-semibold text-gray-900 leading-none">
                46/100
              </p>
              <p className="text-xs text-gray-400 leading-none mt-1">
                Avoid
              </p>
            </div>
          </div>

          {/* Icons */}
          <div className="flex gap-3">
            <svg width="16" height="15">
              <path d="M8 13.5S1 9 1 4.5A3.5 3.5 0 0 1 8 2.9 3.5 3.5 0 0 1 15 4.5C15 9 8 13.5 8 13.5z" stroke="#cfcfcf" strokeWidth="1.3" />
            </svg>

            <svg width="15" height="15">
              <circle cx="12" cy="3" r="1.8" stroke="#cfcfcf" strokeWidth="1.2" />
              <circle cx="12" cy="12" r="1.8" stroke="#cfcfcf" strokeWidth="1.2" />
              <circle cx="3" cy="7.5" r="1.8" stroke="#cfcfcf" strokeWidth="1.2" />
              <path d="M4.7 6.6l5.6-2.8M4.7 8.4l5.6 2.8" stroke="#cfcfcf" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>

        </div>
      </div>

      {/* Oliver Says card */}
      <div className="mx-4 mt-5 mb-4 bg-gray-50 rounded-2xl p-4 shadow-sm">

        <div className="flex items-center gap-2 mb-2">
          <span>🫒</span>
          <span className="text-sm font-semibold text-gray-900">
            Oliver Says:
          </span>
        </div>

        <p className="text-xs text-gray-500">
         This product's low score mainly comes from the processed sugars, like honey and brown sugar, which can impact your family's health when consumed frequently, especially for kids who are still developing. Additionally, there are several additives that aren't ideal for your goal of avoiding processed foods, making this a choice to consider more carefully.
        </p>
      </div>

      {/* Bottom */}
      <div className="px-5 py-3 border-t border-gray-100 text-sm font-semibold text-gray-900">
        Breakdown
      </div>

    </div>
  </div>
</div>
</div>
</div>
  );
}

export default App;
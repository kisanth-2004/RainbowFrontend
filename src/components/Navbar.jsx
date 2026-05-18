

import { useState } from "react";
import { FaTaxi, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ UPDATED menu with ids
  const menuItems = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "Popular Routes", id: "routes" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  // ✅ SCROLL FUNCTION
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* 🔝 Navbar */}
      <nav className="w-full bg-white/90 backdrop-blur-md shadow-sm fixed top-0 left-0 z-50 border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

          <div className="flex items-center gap-3 cursor-pointer group">

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500 
            flex items-center justify-center shadow-lg backdrop-blur-md 
            group-hover:scale-110 transition duration-300">

              <FaTaxi className="text-white text-xl drop-shadow-lg group-hover:rotate-6 transition duration-300" />
            </div>

            <h1 className="text-xl md:text-2xl font-extrabold tracking-wide leading-none">
              <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
                Dropido
              </span>{" "}
              <span className="text-gray-800 group-hover:text-pink-500 transition duration-300">
                Drop Taxi
              </span>
            </h1>

          </div>

          {/* 🖥️ Desktop Menu */}
          <ul className="hidden md:flex gap-8 font-medium">
            {menuItems.map((item, index) => (
              <li
                key={index}
                onClick={() => handleScroll(item.id)} // ✅ added
                className="text-black cursor-pointer relative group transition"
              >
                {item.name}

                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* 📱 Hamburger */}
          <div className="md:hidden">
            <FaBars
              className="text-2xl cursor-pointer text-black"
              onClick={() => setMenuOpen(true)}
            />
          </div>
        </div>
      </nav>

      {/* 📱 Mobile Popup */}
      <div
        className={`fixed top-20 right-4 w-64 rounded-2xl 
        backdrop-blur-xl bg-white/70 border border-white/30 
        shadow-2xl transform transition-all duration-300 ease-out
        ${menuOpen 
          ? "translate-y-0 scale-100 opacity-100" 
          : "translate-y-5 scale-95 opacity-0 pointer-events-none"
        } z-50`}
      >

        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500 opacity-20 blur-xl"></div>

        <div className="relative z-10">

          <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
            <h2 className="font-semibold text-gray-800 tracking-wide">
              Menu
            </h2>

            <FaTimes
              className="cursor-pointer text-gray-700 hover:text-red-400 transition"
              onClick={() => setMenuOpen(false)}
            />
          </div>

          <ul className="flex flex-col p-4 gap-3">

            {menuItems.map((item, index) => (
              <li
                key={index}
                onClick={() => {
                  handleScroll(item.id);   // ✅ added
                  setMenuOpen(false);      // ✅ close menu
                }}
                className="flex items-center justify-between px-3 py-2 rounded-lg 
                cursor-pointer text-gray-800 
                hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 
                hover:text-white transition-all duration-300 group"
              >
                {item.name}

                <span className="opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition">
                  →
                </span>
              </li>
            ))}

          </ul>
        </div>
      </div>

      {/* 🔲 Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
}

export default Navbar;
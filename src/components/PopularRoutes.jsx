

import { FaClock, FaMapMarkerAlt, FaHeart } from "react-icons/fa";

function PopularRoutes({ onBook }) {
  const routes = [
    { from: "Chennai", to: "Pondicherry", distance: "165 km", time: "3.5 Hours", vibe: "Coastal/Weekend Trip" },
    { from: "Bangalore", to: "Mysore", distance: "145 km", time: "3 Hours", vibe: "Heritage/Business" },
    { from: "Coimbatore", to: "Ooty", distance: "85 km", time: "2.5 Hours", vibe: "Hill Station/Tourism" },
    { from: "Madurai", to: "Kodaikanal", distance: "120 km", time: "3 Hours", vibe: "Pilgrimage/Nature" },
    { from: "Kochi", to: "Munnar", distance: "130 km", time: "4 Hours", vibe: "Honeymoon/Scenic" },
  ];

  return (
    <section id="routes" className="py-16 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-12 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-pink-500">
          Popular Routes 🚖
        </h2>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {routes.map((route, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur-md rounded-3xl shadow-lg p-6 hover:shadow-2xl transition-transform transform hover:-translate-y-2 hover:scale-105 flex flex-col justify-between"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{route.from} ↔ {route.to}</h3>
                <div className="flex items-center gap-4 text-gray-600 text-sm mb-2">
                  <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-yellow-500"/> {route.distance}</span>
                  <span className="flex items-center gap-1"><FaClock className="text-yellow-500"/> {route.time}</span>
                </div>
                <p className="flex items-center gap-1 text-gray-700 text-sm"><FaHeart className="text-pink-500"/> {route.vibe}</p>
              </div>
              <button
                onClick={() => onBook({ pickup: route.from, drop: route.to })}
                className="mt-auto bg-gradient-to-r from-yellow-400 to-pink-500 hover:from-pink-500 hover:to-yellow-400 text-white py-2 rounded-xl font-semibold transition w-full shadow-md hover:shadow-xl"
              >
                Click Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularRoutes;
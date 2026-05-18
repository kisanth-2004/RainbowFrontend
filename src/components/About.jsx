import { FaShieldAlt, FaMapMarkedAlt, FaUserTie, FaCar } from "react-icons/fa";

function About({ onBook }) {
  const features = [
    { icon: <FaShieldAlt />, title: "Safety First" },
    { icon: <FaMapMarkedAlt />, title: "State Coverage" },
    { icon: <FaUserTie />, title: "Expert Drivers" },
    { icon: <FaCar />, title: "Premium Fleet" },
  ];

  const cities = [
    "Chennai",
    "Bangalore",
    "Madurai",
    "Coimbatore",
    "Kochi",
    "Hyderabad",
    "Pondicherry",
    "Tirupati",
  ];

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-white to-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* 🔥 Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-6">
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
            We Travel Further For You
          </span>
        </h2>

        {/* ✨ Description */}
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12 text-lg">
          Dropido Drop Taxi is the leading provider of one-way outstation taxi services across South India (TN, KL, KA, AP).
          We specialize in providing safe, reliable, and luxury travel experiences at the most affordable prices.
        </p>

        {/* 🚀 Features */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 mb-16">
          {features.map((item, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-3xl mb-3 text-yellow-500 flex justify-center">
                {item.icon}
              </div>
              <h3 className="font-semibold text-gray-800">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

        {/* 🗺️ Coverage Section */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Coverage Area
          </h3>

          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            We serve all major and tier-2 cities across Tamil Nadu, Kerala,
            Karnataka, and Andhra Pradesh, making us the most comprehensive
            outstation taxi service in South India.
          </p>

          {/* 🌍 Cities Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {cities.map((city, i) => (
              <div
                key={i}
                className="text-center py-3 rounded-xl bg-gradient-to-r from-yellow-100 to-pink-100 text-gray-800 font-medium shadow-sm hover:shadow-md hover:scale-105 transition"
              >
                {city}
              </div>
            ))}
          </div>
        </div>

        {/* 🚖 CTA Button */}
        <div className="text-center">
          <button
  onClick={() => {
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }}
  className="px-8 py-3 rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white font-semibold text-lg shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300"
>
  Book a Ride 🚖
</button>
        </div>

      </div>
    </section>
  );
}

export default About;
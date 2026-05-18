

import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

import homeImg from "../assets/home.jpg";

function Hero() {
  return (
    <section id="home" className="w-full min-h-screen bg-gradient-to-br from-white to-gray-100 flex items-center">
      
      {/* 🔥 MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-10">

        {/* 📝 CONTENT */}
        <div className="flex-1 space-y-6 text-center md:text-left">

          <p className="text-yellow-500 font-semibold tracking-[3px] text-xs md:text-sm uppercase">
            Welcome to Dropido Drop Taxi
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight text-gray-900">
            Travel Smart,
            <br />
            <span className="text-yellow-500">Ride Better 🚕</span>
          </h1>

          <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-md mx-auto md:mx-0">
            Airport Pickup • Outstation • One-Way Rides — Safe rides,
            transparent pricing, and 24/7 trusted drivers.
          </p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
            
           <button
  onClick={() => {
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth"
    });
  }}
  className="bg-yellow-400 text-black px-5 py-2.5 rounded-xl font-semibold shadow-md hover:bg-yellow-300 hover:scale-105 transition duration-300"
>
  Book Now
</button>

<button
  onClick={() => {
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth"
    });
  }}
  className="border border-gray-300 px-5 py-2.5 rounded-xl hover:bg-black hover:text-white transition duration-300"
>
  Our Services
</button>

          </div>

          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start pt-3">
            
            <a
              href="tel:9384263836"
              className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-gray-300 hover:bg-yellow-400 transition"
            >
              <FaPhoneAlt />
              Call
            </a>

            <a
  href="https://wa.me/919384263836"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
>
  <FaWhatsapp />
  WhatsApp
</a>

          </div>

        </div>

        {/* 🚕 IMAGE */}
        <div className="flex-1 flex justify-center md:justify-end">
          
<div className="w-[320px] sm:w-[320px] md:w-[420px] lg:w-[500px] h-[220px] sm:h-[280px] md:h-[360px] relative">            
            <img
              src={homeImg}
              alt="Taxi"
              className="w-full h-full object-cover rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/10 rounded-3xl"></div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
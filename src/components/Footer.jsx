import { FaWhatsapp, FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <>
      {/* 🟢 WhatsApp Floating */}
      <a
        href="https://wa.me/919384263836"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl hover:scale-110 transition duration-300 animate-pulse"
      >
        <FaWhatsapp size={20} />
      </a>

      {/* 📞 Call Floating */}
<a
  href="tel:+919384263836"
  className="fixed bottom-20 right-5 z-50 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-xl hover:scale-110 transition duration-300 animate-pulse"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-5 h-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.516 2.064a2 2 0 01-.45 1.856l-1.27 1.27a16.001 16.001 0 006.586 6.586l1.27-1.27a2 2 0 011.856-.45l2.064.516A2 2 0 0121 16.72V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"
    />
  </svg>
</a>

      {/* 🌊 Soft Wave */}
      <div className="mt-16">
        <svg viewBox="0 0 1440 120" className="w-full h-16">
          <path
            fill="#f8fafc"
            d="M0,64L60,70C120,75,240,85,360,80C480,75,600,55,720,50C840,45,960,55,1080,60C1200,65,1320,65,1380,65L1440,65V120H0Z"
          />
        </svg>
      </div>

      {/* 🌟 Footer */}
      <footer className="px-4 pb-10 bg-gradient-to-b from-white via-gray-50 to-gray-100">

        {/* 🌈 Glass Card */}
        <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl p-6 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.08)]">

          {/* 🔥 Grid */}
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">

            {/* 🌈 Brand */}
            <div className="space-y-3 text-center sm:text-left">
              <h3 className="text-2xl font-extrabold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                Dropido Drop Taxi
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Premium one-way taxi service across South India with comfort & safety.
              </p>
            </div>

            {/* 🔗 Links */}
           
            <div className="text-center sm:text-left">
  <h4 className="font-semibold mb-4 text-gray-800">Quick Links</h4>

  <ul className="space-y-2 text-gray-600 text-sm">
    {["Home", "Routes", "Services", "About"].map((item) => (
      <li
        key={item}
        onClick={() => {
          const sectionId = item.toLowerCase(); // home, routes, services, about
          document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }}
        className="hover:text-orange-500 hover:translate-x-1 transition cursor-pointer"
      >
        {item}
      </li>
    ))}
  </ul>
</div>

            {/* 📍 Coverage */}
            <div className="text-center sm:text-left">
              <h4 className="font-semibold mb-4 text-gray-800">Coverage</h4>
              <p className="text-gray-600 text-sm leading-7">
                Chennai • Madurai <br />
                Coimbatore • Trichy <br />
                Bangalore • Kochi
              </p>
            </div>

            {/* 📞 Contact */}
            <div className="text-center sm:text-left">
  <h4 className="font-semibold mb-4 text-gray-800">Contact</h4>

  <p className="text-gray-600 text-sm leading-7">
    
    📞{" "}
    <a 
      href="tel:+919384263836"
      className="hover:text-orange-500 transition"
    >
      +91 9384263836
    </a>

    <br />

    ✉️{" "}
    <a 
      href="mailto:dropidotaxi@gmail.com"
      className="hover:text-orange-500 transition"
    >
      dropidotaxi@gmail.com
    </a>

  </p>
</div>

          </div>

          {/* 🌐 Social */}
          <div className="flex justify-center gap-4 mt-10">
  {[FaInstagram, FaFacebookF, FaTwitter].map((Icon, i) => {

    // 🔥 links assign
    const links = [
      "https://www.instagram.com/rainbow_drop_taxi",
      "#",
      "#"
    ];

    return (
      <a
        key={i}
        href={links[i]} // 🔥 link attach
        target="_blank" // 🔥 new tab open
        rel="noopener noreferrer"
        className="p-3 rounded-full bg-gray-100 text-gray-700 hover:bg-orange-500 hover:text-white hover:scale-110 shadow-sm hover:shadow-lg transition duration-300 cursor-pointer"
      >
        <Icon size={16} />
      </a>
    );
  })}
</div>

          {/* Divider */}
          <div className="mt-8 border-t border-gray-200"></div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm mt-4 gap-3 text-center">

            <p>© 2026 Dropido Drop Taxi Service</p>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
              <span>Available 24/7</span>
            </div>

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;
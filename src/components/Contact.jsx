



import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="relative py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-7xl mx-auto px-4">

        {/* 🔥 Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-4">
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
            Get in Touch
          </span>
        </h2>

        <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">
          Questions or special requests? Our team is available 24/7 for you 🚖
        </p>

        {/* 🔥 MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* 📞 LEFT SIDE - CONTACT CARDS */}
          <div className="space-y-6">

            {/* Call */}
<div 
  onClick={() => window.location.href = "tel:+919384263836"}
  className="group p-[1px] rounded-2xl bg-gradient-to-r from-yellow-400 to-pink-500 cursor-pointer"
>
  <div className="bg-white rounded-2xl p-6 flex items-center gap-4 hover:shadow-xl transition">
    <div className="p-4 rounded-xl bg-yellow-100 text-yellow-500 text-xl group-hover:scale-110 transition">
      <FaPhoneAlt />
    </div>
    <div>
      <h3 className="font-semibold text-gray-800">Call </h3>
      <p className="text-gray-500 text-sm">
        +91 9384263836 <br />
      </p>
    </div>
  </div>
</div>


{/* Email */}
<div 
  onClick={() => window.location.href = "mailto:dropidotaxi@gmail.com"}
  className="group p-[1px] rounded-2xl bg-gradient-to-r from-pink-500 to-yellow-400 cursor-pointer"
>
  <div className="bg-white rounded-2xl p-6 flex items-center gap-4 hover:shadow-xl transition">
    <div className="p-4 rounded-xl bg-pink-100 text-pink-500 text-xl group-hover:scale-110 transition">
      <FaEnvelope />
    </div>
    <div>
      <h3 className="font-semibold text-gray-800">Email</h3>
      <p className="text-gray-500 text-sm">
        dropidotaxi@gmail.com
      </p>
    </div>
  </div>
</div>


{/* WhatsApp */}
<div 
  onClick={() => window.location.href = "https://wa.me/919384263836"}
  className="group p-[1px] rounded-2xl bg-gradient-to-r from-green-400 to-green-600 cursor-pointer"
>
  <div className="bg-white rounded-2xl p-6 flex items-center gap-4 hover:shadow-xl transition">
    <div className="p-4 rounded-xl bg-green-100 text-green-500 text-xl group-hover:scale-110 transition">
      <FaWhatsapp />
    </div>
    <div>
      <h3 className="font-semibold text-gray-800">WhatsApp</h3>
      <p className="text-gray-500 text-sm">
        Instant Support <br /> +91 9384263836
      </p>
    </div>
  </div>
</div>

          </div>

          {/* 📝 RIGHT SIDE - FORM */}
          <div className="relative">

            {/* Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500 opacity-20 blur-2xl rounded-3xl"></div>

            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8">

              <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">
                Send Message
              </h3>

              <form className="grid gap-5">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                />

                <input
                  type="text"
                  placeholder="Phone"
                  className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                />

                <textarea
                  placeholder="Message"
                  rows="4"
                  className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                ></textarea>

                <button
                  type="submit"
                  className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white py-3 rounded-xl font-semibold shadow-md hover:scale-105 hover:shadow-xl transition"
                >
                  Send Message 🚀
                </button>

              </form>

            </div>
          </div>

        </div>

        {/* 🔻 FOOTER (MODERN) */}


      </div>
    </section>
  );
}

export default Contact;
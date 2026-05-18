







import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const API = import.meta.env.VITE_API_URL;

function Review() {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({
    username: "",
    rating: 0,
    comment: "",
  });

  const [index, setIndex] = useState(0);

  // ✅ Fetch Reviews
  useEffect(() => {
   axios.get(`${API}/api/reviews/latest`)
      .then((res) => setReviews(res.data))
      .catch((err) => console.log(err));
  }, []);

  // ✅ Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [reviews]);

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
   await axios.post(`${API}/api/reviews/add`, form);
    alert("Review Added ✅");
    setForm({ username: "", rating: 0, comment: "" });
  };

  // 🔤 Avatar Initial
  const getInitial = (name) => name?.charAt(0).toUpperCase();

  return (
    <div className="relative max-w-6xl mx-auto mt-16 px-4">

      {/* 🌈 Premium Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="w-72 h-72 bg-orange-300 rounded-full blur-3xl opacity-30 absolute top-0 left-0"></div>
        <div className="w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30 absolute bottom-0 right-0"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* 📝 FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-6 md:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.08)] space-y-5"
        >
          <h2 className="text-2xl font-bold text-gray-900">
            Share Your Experience ✨
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-white text-gray-800 border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />

          {/* ⭐ Stars */}
          <div className="flex gap-3 text-3xl">
            {[1,2,3,4,5].map((star) => (
              <span
                key={star}
                className={`cursor-pointer transition-all duration-300 ${
                  form.rating >= star
                    ? "text-yellow-400 scale-110"
                    : "text-gray-300"
                }`}
                onClick={() => setForm({ ...form, rating: star })}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            placeholder="Write your review..."
            rows="4"
            className="w-full bg-white text-gray-800 border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            value={form.comment}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
          />

          <button className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:scale-[1.03] active:scale-95 transition shadow-lg">
            Submit Review 🚀
          </button>
        </form>

        {/* 🎬 REVIEW SLIDER */}
        <div className="relative h-64 flex items-center justify-center overflow-hidden">

          <AnimatePresence mode="wait">
            {reviews.length > 0 && (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -40, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="bg-white/70 backdrop-blur-xl border border-white/40 p-6 md:p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] w-full text-center"
              >
                {/* 👤 Avatar */}
                <div className="w-14 h-14 mx-auto mb-3 flex items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-pink-400 text-white font-bold text-lg shadow-md">
                  {getInitial(reviews[index]?.username)}
                </div>

                <h3 className="font-semibold text-lg text-gray-900">
                  {reviews[index]?.username}
                </h3>

                <p className="text-yellow-400 text-lg mt-1">
                  {"★".repeat(reviews[index]?.rating)}
                </p>

                <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                  {reviews[index]?.comment}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}

export default Review;





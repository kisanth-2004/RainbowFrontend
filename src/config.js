// const isLocal = window.location.hostname === "localhost";

// export const API_URL = isLocal
//   ? "http://localhost:5000"
//   : "https://rainbow-backend.onrender.com";



const LOCAL_URL = "http://localhost:5000";
const LIVE_URL = "https://rainbow-backend.onrender.com";

// 🌍 Auto detect environment
export const API_URL =
  window.location.hostname === "localhost" ? LOCAL_URL : LIVE_URL;




// import React, { useEffect, useState } from "react";

// function LoadingScreen() {
//   const [done, setDone] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDone(true);
//     }, 2500);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="h-screen flex items-center justify-center bg-gradient-to-br from-yellow-200 via-yellow-100 to-white px-4">

//       {/* Premium Glass Card */}
//       <div className="relative w-full max-w-md p-[1px] rounded-3xl bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500">

//         <div className="bg-white/70 backdrop-blur-2xl rounded-3xl p-6 text-center shadow-2xl">

//           {!done ? (
//             <>
//               {/* Title */}
//               <h2 className="text-xl md:text-2xl font-bold text-gray-800">
//                 Finding your ride 🚖
//               </h2>

//               {/* Animated Dots */}
//               <div className="flex justify-center mt-2 space-x-1">
//                 <span className="dot"></span>
//                 <span className="dot delay-1"></span>
//                 <span className="dot delay-2"></span>
//               </div>

//               {/* Progress Bar */}
//               <div className="mt-6 w-full h-3 bg-gray-200 rounded-full overflow-hidden">
//                 <div className="progress-bar"></div>
//               </div>

//               {/* Car Animation */}
//               <div className="relative mt-4">
//                 <div className="car">🚗</div>
//               </div>

//               <p className="mt-6 text-gray-600 text-sm md:text-base">
//                 Booking your ride securely...
//               </p>
//             </>
//           ) : (
//             <>
//               {/* Success Animation */}
//               <div className="flex flex-col items-center">
//                 <div className="success-circle">
//                   ✓
//                 </div>

//                 <h2 className="text-xl md:text-2xl font-bold mt-4 text-green-700">
//                   Booking Confirmed!
//                 </h2>

//                 <p className="text-gray-600 mt-2 text-sm md:text-base">
//                   Your driver is on the way 🚖
//                 </p>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Styles */}
//       <style>
//         {`
//         /* Progress Bar */
//         .progress-bar {
//           height: 100%;
//           width: 0%;
//           background: linear-gradient(to right, #facc15, #f97316);
//           animation: load 2.5s ease forwards;
//         }

//         @keyframes load {
//           0% { width: 0%; }
//           100% { width: 100%; }
//         }

//         /* Car */
//         .car {
//           position: absolute;
//           left: -20px;
//           font-size: 22px;
//           animation: moveCar 2.5s linear forwards;
//         }

//         @keyframes moveCar {
//           0% { left: -20px; }
//           100% { left: 100%; }
//         }

//         /* Loading dots */
//         .dot {
//           width: 6px;
//           height: 6px;
//           background: #555;
//           border-radius: 50%;
//           animation: blink 1.4s infinite both;
//         }

//         .delay-1 { animation-delay: 0.2s; }
//         .delay-2 { animation-delay: 0.4s; }

//         @keyframes blink {
//           0%, 80%, 100% { opacity: 0.3; }
//           40% { opacity: 1; }
//         }

//         /* Success circle */
//         .success-circle {
//           width: 70px;
//           height: 70px;
//           background: #22c55e;
//           color: white;
//           font-size: 32px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 50%;
//           animation: pop 0.5s ease forwards;
//           box-shadow: 0 0 20px rgba(34,197,94,0.5);
//         }

//         @keyframes pop {
//           0% { transform: scale(0); opacity: 0; }
//           100% { transform: scale(1); opacity: 1; }
//         }
//         `}
//       </style>
//     </div>
//   );
// }

// export default LoadingScreen;




import React, { useEffect, useState } from "react";

function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDone(true);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen flex items-center justify-center animated-bg overflow-hidden relative">

      {/* Glow Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Card */}
      <div className="card">
        {!done ? (
          <div className="fadeInUp">
            <h2 className="title">Finding your ride 🚖</h2>

            {/* Dual Ring Loader */}
            <div className="loader-wrap">
              <div className="ring"></div>
              <div className="ring ring2"></div>
            </div>

            <p className="sub">
              Matching you with nearby drivers...
            </p>

            {/* Floating Car */}
            <div className="car">🚗</div>
          </div>
        ) : (
          <div className="fadeInUp">
            <div className="success">
              ✓
              <span className="ripple"></span>
            </div>

            <h2 className="success-title">Ride Confirmed</h2>
            <p className="sub">Driver is on the way 🚖</p>
          </div>
        )}
      </div>

      <style>{`
      /* 🌌 Animated Background */
      .animated-bg {
        background: linear-gradient(-45deg, #0f0f0f, #1a1a1a, #111, #000);
        background-size: 400% 400%;
        animation: gradientMove 8s ease infinite;
      }

      @keyframes gradientMove {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      /* 💡 Glow blobs */
      .blob {
        position: absolute;
        width: 400px;
        height: 400px;
        border-radius: 50%;
        filter: blur(120px);
        opacity: 0.2;
        animation: floatBlob 10s infinite alternate;
      }

      .blob1 {
        background: #facc15;
        top: -100px;
        left: -100px;
      }

      .blob2 {
        background: #f97316;
        bottom: -100px;
        right: -100px;
      }

      @keyframes floatBlob {
        from { transform: translateY(0px); }
        to { transform: translateY(50px); }
      }

      /* 🧊 Glass Card */
      .card {
        position: relative;
        padding: 40px;
        width: 100%;
        max-width: 380px;
        border-radius: 30px;
        backdrop-filter: blur(20px);
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,255,255,0.1);
        text-align: center;
        color: white;
        box-shadow: 0 0 40px rgba(255, 200, 0, 0.15);
        animation: scaleIn 0.5s ease;
      }

      @keyframes scaleIn {
        from { transform: scale(0.9); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }

      .title {
        font-size: 22px;
        font-weight: 600;
      }

      .sub {
        margin-top: 15px;
        font-size: 14px;
        color: #bbb;
      }

      /* 🌀 Loader */
      .loader-wrap {
        margin-top: 25px;
        position: relative;
        width: 60px;
        height: 60px;
        margin-inline: auto;
      }

      .ring {
        position: absolute;
        width: 60px;
        height: 60px;
        border: 3px solid transparent;
        border-top: 3px solid #facc15;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      .ring2 {
        border-top: 3px solid #f97316;
        animation-duration: 1.5s;
        opacity: 0.7;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      /* 🚗 Floating Car */
      .car {
        margin-top: 25px;
        font-size: 26px;
        animation: drift 2s ease-in-out infinite;
      }

      @keyframes drift {
        0%,100% { transform: translateX(0); }
        50% { transform: translateX(8px); }
      }

      /* ✅ Success */
      .success {
        width: 80px;
        height: 80px;
        margin: auto;
        border-radius: 50%;
        background: linear-gradient(135deg, #22c55e, #4ade80);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 34px;
        position: relative;
        box-shadow: 0 0 30px rgba(34,197,94,0.6);
        animation: pop 0.4s ease;
      }

      @keyframes pop {
        from { transform: scale(0); }
        to { transform: scale(1); }
      }

      /* Ripple effect */
      .ripple {
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        border: 2px solid #4ade80;
        animation: ripple 1.5s infinite;
      }

      @keyframes ripple {
        0% { transform: scale(1); opacity: 0.6; }
        100% { transform: scale(1.6); opacity: 0; }
      }

      .success-title {
        margin-top: 20px;
        font-size: 22px;
        color: #4ade80;
      }

      /* Fade Up */
      .fadeInUp {
        animation: fadeUp 0.6s ease;
      }

      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      `}</style>
    </div>
  );
}

export default LoadingScreen;
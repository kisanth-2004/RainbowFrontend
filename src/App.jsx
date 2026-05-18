


import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Service from "./components/Service";
import PopularRoutes from "./components/PopularRoutes";
import About from "./components/About";
import Contact from "./components/Contact"; 
import Footer from "./components/Footer";
import Review from "./components/Review"; // or correct path
import { useState } from "react";

function App() {
  const [prefill, setPrefill] = useState({}); // pass pickup/drop to Service

  return (
    <>
      <Navbar />
      <Home />
    
      
      {/* 1️⃣ Service comes first */}
      <Service prefill={prefill} />

      {/* 2️⃣ PopularRoutes comes second */}
      <PopularRoutes onBook={(data) => setPrefill(data)} />

      {/* 3️⃣ About comes third */}
      <About onBook={(data) => setPrefill(data)} />

      {/* 4️⃣ Contact comes fourth */}
      <Contact />

      <Footer />

      <Review />
    </>
  );
}

export default App;
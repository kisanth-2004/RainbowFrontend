






















import { useState, useEffect, useRef } from "react"; // ✅ added useEffect & useRef
import axios from "axios";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

import sedan from "../assets/dzire.jpg";
import etios from "../assets/etios.jpg";
import suvImg from "../assets/ertiga.jpg";
import innovaImg from "../assets/crysta.jpg";

import LoadingScreen from "./LoadingScreen";


const API = import.meta.env.VITE_API_URL;

function Service({ prefill }) { // ✅ added prefill prop
  const formRef = useRef(null); // ✅ ref to scroll

  const [tripType, setTripType] = useState("oneway");
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    pickup: "",
    drop: "",
    date: "",
    time: "",
    returnDate: "",
    car: ""
  });

  const [loading, setLoading] = useState(false);

const [pickupSuggestions, setPickupSuggestions] = useState([]);
const [dropSuggestions, setDropSuggestions] = useState([]);
  


const fetchLocations = async (input, type) => {
  if (!input || input.length < 2) return;

  try {
   const res = await axios.get(
  "https://nominatim.openstreetmap.org/search",
  {
    params: {
      q: input,
      format: "json",
      limit: 5,

      // 🔥 ADD THIS LINE
      countrycodes: "in"
    }
  }
);







    if (type === "pickup") {
      setPickupSuggestions(res.data);
    } else {
      setDropSuggestions(res.data);
    }

  } catch (err) {
    console.log(err);
  }
};






  // ✅ prefill pickup/drop & scroll to form
  useEffect(() => {
    if (prefill?.pickup || prefill?.drop) {
      setForm(prev => ({
        ...prev,
        pickup: prefill.pickup || "",
        drop: prefill.drop || ""
      }));
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [prefill]);

  const cars = [
  { name: "Sedan", seats: "4+1", oneway: 14, round: 13, img: sedan },
  { name: "Etios", seats: "4+1", oneway: 14, round: 13, img: etios },
  { name: "SUV", seats: "7+1", oneway: 19, round: 18, img: suvImg },
  { name: "Innova Crysta", seats: "7+1", oneway: 21, round: 20, img: innovaImg },
];


  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setForm({ ...form, pickup: `Lat:${pos.coords.latitude}, Lng:${pos.coords.longitude}` });
    });
  };

 const handleChange = (e) => {
  const { name, value } = e.target;

  if (name === "mobile" && !/^[0-9]*$/.test(value)) return;

  setForm({ ...form, [name]: value });

  // 🔥 ADD THIS ONLY
  if (name === "pickup") {
    fetchLocations(value, "pickup");
  } else if (name === "drop") {
    fetchLocations(value, "drop");
  }
};

  // const handleSubmit = async () => {
  //   try {
  //     await axios.post("http://localhost:5000/api/book", { ...form, tripType });
  //     alert("✅ Booking Successful!");
  //   } catch {
  //     alert("❌ Error booking");
  //   }
  // };

  const handleSubmit = async () => {
  try {
    setLoading(true); // ✅ added

    await axios.post(`${API}/api/book`, { ...form, tripType });

    setTimeout(() => {
      setLoading(false); // ✅ added
      alert("✅ Booking Successful!");
    }, 2000);

  } catch {
    setLoading(false); // ✅ added
    alert("❌ Error booking");
  }
};
if (loading) {
  return <LoadingScreen />;
}
  return (
    <section id="services" ref={formRef} className="py-16 bg-gradient-to-b from-gray-50 to-gray-100"> {/* ✅ added ref */}
      <div className="max-w-6xl mx-auto px-4">

        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-center text-gray-800 mb-12">
          Book Your Ride 🚖
        </h2>

        {/* Trip Type */}
        <div className="flex justify-center gap-6 mb-8">
          {["oneway", "round"].map(type => (
            <button
              key={type}
              onClick={() => setTripType(type)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300
              ${tripType === type ? "bg-yellow-400 text-white shadow-lg" : "bg-white text-gray-600 border border-gray-300 hover:shadow-md"}`}>
              {type === "oneway" ? "Oneway" : "Round Trip"}
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="grid md:grid-cols-2 gap-5 bg-white p-8 rounded-3xl shadow-lg">
          <input name="name" placeholder="Name" onChange={handleChange}
            className="input-modern" value={form.name}/>
          <input name="mobile" placeholder="Mobile Number" maxLength="10" onChange={handleChange}
            className="input-modern" value={form.mobile}/>
          
          <div className="flex gap-2 items-center relative">
  <input name="pickup" placeholder="Pickup Location" onChange={handleChange} className="input-modern w-full" value={form.pickup}/>
  <button onClick={getLocation} className="bg-yellow-400 p-3 rounded-xl hover:bg-yellow-500 transition">📍</button>

  {/* 🔥 ADD THIS */}
  {pickupSuggestions.length > 0 && (
    <ul className="absolute top-14 left-0 w-full bg-white shadow-lg rounded-xl z-50 max-h-40 overflow-y-auto">
      {pickupSuggestions.map((item, i) => (
        <li
          key={i}
          onClick={() => {
            setForm({ ...form, pickup: item.display_name });
            setPickupSuggestions([]);
          }}
          className="p-2 hover:bg-yellow-100 cursor-pointer text-sm"
        >
          {item.display_name}
        </li>
      ))}
    </ul>
  )}
</div>
<div className="relative">
  <input name="drop" placeholder="Drop Location" onChange={handleChange} className="input-modern" value={form.drop}/>

  {/* 🔥 ADD THIS */}
  {dropSuggestions.length > 0 && (
    <ul className="absolute top-14 left-0 w-full bg-white shadow-lg rounded-xl z-50 max-h-40 overflow-y-auto">
      {dropSuggestions.map((item, i) => (
        <li
          key={i}
          onClick={() => {
            setForm({ ...form, drop: item.display_name });
            setDropSuggestions([]);
          }}
          className="p-2 hover:bg-yellow-100 cursor-pointer text-sm"
        >
          {item.display_name}
        </li>
      ))}
    </ul>
  )}
</div>
<div>
  <label className="text-sm text-gray-600 ml-2">Select Date</label>
  <input
    type="date"
    name="date"
    onChange={handleChange}
    className="input-modern mt-1"
    value={form.date}
  />
</div>

<div>
  <label className="text-sm text-gray-600 ml-2">Select Time</label>
  <input
    type="time"
    name="time"
    onChange={handleChange}
    className="input-modern mt-1"
    value={form.time}
  />
</div>

          {tripType === "round" && (
            <input type="date" name="returnDate" onChange={handleChange} className="input-modern md:col-span-2" value={form.returnDate}/>
          )}
        </div>

        {/* Cars */}
        <h3 className="mt-12 text-xl md:text-2xl font-semibold text-gray-700 mb-4">Choose Your Comfort</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {cars.map((car, i) => (
            <div key={i}
              onClick={() => setForm({...form, car: car.name})}
              className={`cursor-pointer p-4 rounded-2xl shadow-md transition-transform transform hover:-translate-y-1
                ${form.car===car.name ? "border-4 border-yellow-400" : "border border-gray-200"}`}>
              
              <img src={car.img} alt={car.name} className="rounded-xl mb-3 object-cover w-full h-36"/>
              <h4 className="font-bold text-lg">{car.name}</h4>
              <p className="text-gray-500">{car.seats} Seats</p>
             <p className="text-gray-700 font-semibold mt-1">
  ₹{tripType === "round" ? car.round : car.oneway}/km
</p>
            </div>
          ))}
        </div>

        {/* Submit */}
        <button onClick={handleSubmit}
          className="mt-8 w-full bg-yellow-400 text-white font-bold py-4 rounded-2xl text-lg shadow-lg hover:bg-yellow-500 transition">
          Confirm Booking
        </button>

        {/* Contact */}
        <div className="flex justify-center gap-6 mt-6 text-2xl text-gray-700">
          <a href="tel:9384263836" className="hover:text-yellow-400 transition"><FaPhoneAlt /></a>
          <a href="https://wa.me/919384263836" className="hover:text-green-500 transition"><FaWhatsapp /></a>
        </div>

      </div>

      {/* Tailwind input-modern style */}
      <style>
        {`
          .input-modern {
            width: 100%;
            padding: 0.75rem 1rem;
            border: 2px solid #e5e7eb;
            border-radius: 1rem;
            outline: none;
            transition: all 0.3s;
          }
          .input-modern:focus {
            border-color: #facc15;
            box-shadow: 0 4px 12px rgba(250, 204, 21, 0.3);
          }
        `}
      </style>
    </section>
  );
}

export default Service;












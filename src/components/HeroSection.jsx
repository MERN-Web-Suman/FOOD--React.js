// HeroSection.jsx
import { useState, useEffect } from "react";
import { useWindowSize } from "react-use";
import AOS from "aos";
import "aos/dist/aos.css";
import toast from "react-hot-toast";
import Confetti from "react-confetti";
import ReactTypingEffect from "react-typing-effect";

const HeroSection = () => {
  const [location, setLocation] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const handleSearch = () => {
    if (!location) {
      toast.error("Please enter your location!");
    } else {
      toast.success(`Showing restaurants near ${location}`);
      triggerConfetti();
    }
  };

  const handleOrder = () => {
    toast.success("Order Placed Successfully!");
    triggerConfetti();
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Confetti */}
      {showConfetti && <Confetti width={width} height={height} />}

      {/* Gradient + Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/70 via-red-600/70 to-pink-700/70"></div>

      <div className="relative z-10 max-w-2xl px-6" data-aos="fade-up">
        {/* Dynamic Typing Tagline */}
        <h1 className="text-2xl md:text-6xl font-extrabold drop-shadow-lg mb-4">
          <ReactTypingEffect
            text={[
              "Order Your Favorite Food Anytime 🍔",
              "Fresh Meals Delivered Fast 🚀",
              "Tasty Bites at Your Doorstep 🍕",
            ]}
            speed={100}
            eraseSpeed={50}
            eraseDelay={2000}
            typingDelay={500}
          />
        </h1>

        <p className="text-lg md:text-xl mb-6 text-gray-200">
          Delicious meals from top restaurants delivered in minutes
        </p>

        {/* Search Box */}
        <div
          className="flex flex-col md:flex-row items-center gap-3 bg-white/95 p-2 rounded-2xl shadow-lg max-w-xl mx-auto"
          data-aos="zoom-in"
        >
          <input
            type="text"
            placeholder="Enter your location..."
            className="flex-1 p-3 rounded-xl text-gray-800 outline-none"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-orange-600 hover:to-red-600 text-white px-6 py-3 rounded-xl font-semibold transition-transform hover:scale-105"
          >
            Search
          </button>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center mt-6" data-aos="fade-up">
          <button
            onClick={handleOrder}
            className="px-6 py-3 bg-white text-red-600 rounded-xl font-bold shadow-lg hover:bg-gray-100 transition-transform hover:scale-105"
          >
            Order Now
          </button>
          <button className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-xl font-bold shadow-lg hover:opacity-90 transition-transform hover:scale-105">
            View Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

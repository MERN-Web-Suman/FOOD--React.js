import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import { FaLeaf, FaRocket } from "react-icons/fa"; // Mission & Vision icons

const AboutUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const handleNotify = () => {
    toast.success("Thanks for exploring our About Us section!");
  };

  return (
    <section className="relative py-16 px-6 md:px-16 bg-gradient-to-r from-yellow-100 via-red-100 to-pink-100 overflow-hidden">
      <Toaster position="top-right" />
      {/* Parallax Background Shape */}
      <div className="absolute top-0 left-0 w-full h-full bg-fixed bg-[url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10 -z-10"></div>

      <div className="max-w-6xl mx-auto text-center">
        <h2
          data-aos="fade-down"
          className="text-4xl md:text-5xl font-bold text-red-600 mb-6"
        >
          About Us
        </h2>

        <p
          data-aos="fade-up"
          className="text-lg md:text-xl text-gray-700 mb-12 leading-relaxed"
        >
          Welcome to FoodieExpress! We deliver fresh, healthy, and delicious meals
          right to your doorstep. Our mission is to make every meal an enjoyable
          experience while ensuring fast and reliable delivery.
        </p>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div
            data-aos="flip-left"
            className="bg-white shadow-lg rounded-lg p-8 transform transition-transform duration-500 hover:scale-105 cursor-pointer"
          >
            <div className="flex items-center justify-center mb-4 text-red-500 text-4xl">
              <FaLeaf />
            </div>
            <h3 className="text-2xl font-semibold text-red-500 mb-4 text-center">
              Our Mission
            </h3>
            <p className="text-gray-700 text-center">
              To provide healthy and delicious meals quickly, making every
              dining experience enjoyable for our customers.
            </p>
          </div>

          {/* Vision Card */}
          <div
            data-aos="flip-right"
            className="bg-white shadow-lg rounded-lg p-8 transform transition-transform duration-500 hover:scale-105 cursor-pointer"
          >
            <div className="flex items-center justify-center mb-4 text-red-500 text-4xl">
              <FaRocket />
            </div>
            <h3 className="text-2xl font-semibold text-red-500 mb-4 text-center">
              Our Vision
            </h3>
            <p className="text-gray-700 text-center">
              To be the most loved food delivery service, spreading happiness
              and taste in every home.
            </p>
          </div>
        </div>

        {/* Notify Button */}
        <button
          onClick={handleNotify}
          className="mt-12 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Say Hello!
        </button>
      </div>
    </section>
  );
};

export default AboutUs;

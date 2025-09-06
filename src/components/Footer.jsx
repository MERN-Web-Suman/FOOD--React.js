// Footer.jsx
import React, { useEffect } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import toast from "react-hot-toast";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    toast.success("Subscribed Successfully!");
  };

  return (
    <footer className="bg-[#0F172A] text-white py-10 px-5 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Quick Links */}
        <div data-aos="fade-up">
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-yellow-400 cursor-pointer transition-colors">Menu</li>
            <li className="hover:text-yellow-400 cursor-pointer transition-colors">Offers</li>
            <li className="hover:text-yellow-400 cursor-pointer transition-colors">About</li>
            <li className="hover:text-yellow-400 cursor-pointer transition-colors">Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div data-aos="fade-up" data-aos-delay="200">
          <h3 className="text-xl font-bold mb-4">Contact Info</h3>
          <p>Email: contact@foodie.com</p>
          <p>Phone: +91 12345 67890</p>
          <p>Address: 123, Food Street, City, India</p>
        </div>

        {/* Social Media + Newsletter */}
        <div data-aos="fade-up" data-aos-delay="400">
          <h3 className="text-xl font-bold mb-4">Follow Us</h3>
          <div className="flex space-x-4 mb-4">
            <FaFacebookF className="hover:text-yellow-400 cursor-pointer transition-colors" />
            <FaTwitter className="hover:text-yellow-400 cursor-pointer transition-colors" />
            <FaInstagram className="hover:text-yellow-400 cursor-pointer transition-colors" />
            <FaLinkedinIn className="hover:text-yellow-400 cursor-pointer transition-colors" />
          </div>

          {/* Newsletter Subscribe */}
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="p-2 rounded-md text-black flex-1"
              required
            />
            <button
              type="submit"
              className="bg-yellow-400 text-black font-bold px-4 py-2 rounded-md hover:bg-yellow-500 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="text-center mt-10 border-t border-white/30 pt-5" data-aos="fade-up" data-aos-delay="600">
        &copy; {new Date().getFullYear()} FoodieExpress. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;

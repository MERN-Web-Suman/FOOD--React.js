// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart, User } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import toast from "react-hot-toast";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Mobile menu
  const [cartOpen, setCartOpen] = useState(false); // Cart Drawer
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Cheese Pizza", price: 250, qty: 1, img: "https://picsum.photos/80" },
    { id: 2, name: "Veg Burger", price: 150, qty: 2, img: "https://picsum.photos/81" },
  ]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    toast.success("Logged in successfully!");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    toast("Logged out", { icon: "👋" });
  };

  const updateQty = (id, change) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + change) } : item
      )
    );
    toast.success("Quantity updated");
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast.error("Item removed from cart");
  };

  const handleCheckout = () => {
    toast.success("Checkout successful 🚀");
    setCartItems([]);
    setCartOpen(false);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <>
      {/* Navbar */}
      <nav
        className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 shadow-xl fixed w-full top-0 z-50"
        data-aos="fade-down"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 text-white font-extrabold text-2xl tracking-wide cursor-pointer">
              🍴 FoodieExpress
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex space-x-6 text-white font-medium">
              <a href="#home" className="hover:text-yellow-200 transition">Home</a>
              <a href="#menu" className="hover:text-yellow-200 transition">Menu</a>
              <a href="#offers" className="hover:text-yellow-200 transition">Offers</a>
              <a href="#about" className="hover:text-yellow-200 transition">About</a>
              <a href="#contact" className="hover:text-yellow-200 transition">Contact</a>
            </div>

            {/* Search + Cart + User */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Search Bar */}
              <input
                type="text"
                placeholder="Search food..."
                className="px-3 py-1 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-300"
              />

              {/* Cart */}
              <div className="relative cursor-pointer" onClick={() => setCartOpen(true)}>
                <ShoppingCart className="w-6 h-6 text-white" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-300 text-black text-xs font-bold rounded-full px-1">
                    {cartCount}
                  </span>
                )}
              </div>

              {/* User Login/Profile */}
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-white hover:text-yellow-200"
                >
                  <User className="w-5 h-5" /> Logout
                </button>
              ) : (
                <button
                  onClick={handleLogin}
                  className="bg-yellow-300 text-black px-3 py-1 rounded-full font-semibold hover:bg-yellow-400 transition"
                >
                  Login / Signup
                </button>
              )}
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white focus:outline-none"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className="md:hidden bg-red-700 text-white space-y-3 px-4 py-4"
            data-aos="fade-down"
          >
            <a href="#home" className="block">Home</a>
            <a href="#menu" className="block">Menu</a>
            <a href="#offers" className="block">Offers</a>
            <a href="#about" className="block">About</a>
            <a href="#contact" className="block">Contact</a>
            <div className="flex items-center justify-between">
              {/* Cart */}
              <div className="relative cursor-pointer" onClick={() => setCartOpen(true)}>
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-300 text-black text-xs font-bold rounded-full px-1">
                    {cartCount}
                  </span>
                )}
              </div>
              {/* Login Button */}
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 hover:text-yellow-300"
                >
                  <User className="w-5 h-5" /> Logout
                </button>
              ) : (
                <button
                  onClick={handleLogin}
                  className="bg-yellow-300 text-black px-3 py-1 rounded-full font-semibold hover:bg-yellow-400 transition"
                >
                  Login / Signup
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 flex justify-end z-50">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setCartOpen(false)}
          ></div>

          {/* Drawer */}
          <div
            className="relative w-80 md:w-96 bg-white h-full shadow-2xl p-6 flex flex-col"
            data-aos="fade-left"
          >
            <button
              onClick={() => setCartOpen(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-red-500"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold mb-6 text-orange-600">Your Cart</h2>

            {cartItems.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <div className="flex-1 space-y-4 overflow-y-auto">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-3"
                  >
                    <div className="flex items-center space-x-3">
                      <img src={item.img} alt={item.name} className="w-14 h-14 rounded-lg" />
                      <div>
                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-orange-600">₹{item.price}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="px-2 py-1 bg-red-500 text-white rounded"
                      >
                        -
                      </button>
                      <span className="px-2">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="px-2 py-1 bg-green-500 text-white rounded"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-2 text-red-500 hover:text-red-700"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="mt-6 border-t pt-4">
                <h3 className="text-lg font-bold flex justify-between">
                  Total: <span className="text-orange-600">₹{totalPrice}</span>
                </h3>
                <button
                  onClick={handleCheckout}
                  className="w-full mt-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

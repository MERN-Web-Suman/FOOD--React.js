import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "react-slick";
import toast from "react-hot-toast";
import { useWindowSize } from "react-use";
import Confetti from "react-confetti";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const restaurants = [
  {
    name: "Pizza Palace",
    cuisine: "Italian • Fast Food",
    rating: "4.7",
    time: "30 min",
    img: "https://tse4.mm.bing.net/th/id/OIP.LU_kNRQCU_OpuFRps60P1gHaEo?pid=Api&P=0&h=180",
  },
  {
    name: "Burger Hub",
    cuisine: "American • Snacks",
    rating: "4.5",
    time: "25 min",
    img: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Royal Biryani",
    cuisine: "Indian • Mughlai",
    rating: "4.8",
    time: "40 min",
    img: "https://images.pexels.com/photos/106968/pexels-photo-106968.jpeg?cs=srgb&dl=food-restaurant-106968.jpg&fm=jpg",
  },
  {
    name: "Cool Drinks",
    cuisine: "Juices • Beverages",
    rating: "4.6",
    time: "20 min",
    img: "https://media.istockphoto.com/photos/luxury-restaurant-table-on-sunset-picture-id502840530?b=1&k=20&m=502840530&s=170667a&w=0&h=MesYeqTf7HCD3OFS3tj5L88E9KbuSEKoV5OSLnWuSdo=",
  },
  {
    name: "Sweet Desserts",
    cuisine: "Bakery • Ice Cream",
    rating: "4.9",
    time: "15 min",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
  },
];

const FeaturedRestaurants = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const handleOrder = (name) => {
    toast.success(`🍽️ Order from ${name} placed!`);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000); // Confetti 3 sec
  };

  return (
    <section className="py-14 bg-gradient-to-r from-yellow-50 via-white to-orange-50 relative">
      {showConfetti && <Confetti width={width} height={height} recycle={false} />}

      <div className="container mx-auto px-4">
        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-10 text-orange-700"
          data-aos="fade-up"
        >
          ⭐ Featured Restaurants
        </h2>

        {/* Desktop Grid */}
        <div
          className="hidden md:grid grid-cols-3 lg:grid-cols-5 gap-6"
          data-aos="fade-up"
        >
          {restaurants.map((res, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer"
            >
              <img
                src={res.img}
                alt={res.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-800">{res.name}</h3>
                <p className="text-sm text-gray-500">{res.cuisine}</p>
                <div className="flex justify-between items-center mt-2 text-sm">
                  <span className="text-yellow-600 font-semibold">⭐ {res.rating}</span>
                  <span className="text-gray-600">{res.time}</span>
                </div>
                <button
                  onClick={() => handleOrder(res.name)}
                  className="mt-3 w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-medium py-2 rounded-lg shadow hover:opacity-90 transition"
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden" data-aos="zoom-in">
          <Slider {...sliderSettings}>
            {restaurants.map((res, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden mx-2">
                <img
                  src={res.img}
                  alt={res.name}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg text-gray-800">{res.name}</h3>
                  <p className="text-sm text-gray-500">{res.cuisine}</p>
                  <div className="flex justify-between items-center mt-2 text-sm">
                    <span className="text-yellow-600 font-semibold">⭐ {res.rating}</span>
                    <span className="text-gray-600">{res.time}</span>
                  </div>
                  <button
                    onClick={() => handleOrder(res.name)}
                    className="mt-3 w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-medium py-2 rounded-lg shadow hover:opacity-90 transition"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRestaurants;

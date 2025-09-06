import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "react-slick";
import { toast } from "react-hot-toast";
import { Copy } from "lucide-react";

const offers = [
  {
    id: 1,
    title: "Flat 50% OFF",
    desc: "On your first order above ₹299",
    code: "WELCOME50",
    img: "https://images.unsplash.com/photo-1672246934557-2ee322c2a5b9?blend=000000&blend-alpha=10&blend-mode=normal&blend-w=1&crop=faces%2Cedges&h=630&mark=https:%2F%2Fimages.unsplash.com%2Fopengraph%2Flogo.png&mark-align=top%2Cleft&mark-pad=50&mark-w=64&w=1200&auto=format&fit=crop&q=60&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzAzMjA4MDQ1fA&ixlib=rb-4.0.3" // Pizza
  },
  {
    id: 2,
    title: "Free Delivery",
    desc: "On all orders above ₹199",
    code: "FREEDEL",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80" // Burger
  },
  {
    id: 3,
    title: "Get 30% OFF",
    desc: "For weekend special orders",
    code: "WEEKEND30",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80" // Biryani/Indian Food
  }
];


const SpecialOffers = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once:false });
  }, []);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`Coupon Code "${code}" copied!`);
  };

  // slider settings
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768, // mobile view
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <section
      className="py-12 px-4 md:px-10 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500"
      id="offers"
    >
      <h2
        data-aos="fade-up"
        className="text-3xl md:text-4xl font-bold text-white text-center mb-8"
      >
        🔥 Special Offers & Deals
      </h2>

      <Slider {...settings}>
        {offers.map((offer) => (
          <div
            key={offer.id}
            data-aos="zoom-in"
            className="px-3"
          >
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition transform duration-300">
              <img
                src={offer.img}
                alt={offer.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-5 text-center">
                <h3 className="text-xl font-bold text-gray-800">
                  {offer.title}
                </h3>
                <p className="text-gray-600 mt-1">{offer.desc}</p>

                <div className="flex items-center justify-center gap-2 mt-3 bg-gray-100 p-2 rounded-xl">
                  <span className="font-mono text-lg text-red-600">
                    {offer.code}
                  </span>
                  <button
                    onClick={() => copyCode(offer.code)}
                    className="p-2 hover:bg-red-100 rounded-full"
                  >
                    <Copy className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default SpecialOffers;

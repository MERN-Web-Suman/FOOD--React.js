import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import toast from "react-hot-toast";
import { Star } from "lucide-react";

const foodItems = [
  {
    id: 1,
    name: "Veg Pizza",
    price: 299,
    rating: 4.5,
    type: "veg",
    img: "https://images.unsplash.com/photo-1573821663912-6df460f9c684?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max&ixid=eyJhcHBfaWQiOjEyMDd9",
  },
  {
    id: 2,
    name: "Chicken Burger",
    price: 199,
    rating: 4.2,
    type: "nonveg",
    img: "https://tse4.mm.bing.net/th/id/OIP.m93SV6ox1swkqRaBnEzbHgHaHa?pid=Api&P=0&h=180",
  },
  {
    id: 3,
    name: "Paneer Biryani",
    price: 249,
    rating: 4.7,
    type: "veg",
    img: "https://tse2.mm.bing.net/th/id/OIP.6LhSISa_GGK91x37f-lvogHaHa?pid=Api&P=0&h=180",
  },
  {
    id: 4,
    name: "Mutton Kebab",
    price: 349,
    rating: 4.8,
    type: "nonveg",
    img: "https://tse4.mm.bing.net/th/id/OIP.WZ7QedypvdePsSDjuY3ZogHaEx?pid=Api&P=0&h=180",
  },
];

export default function FoodMenu() {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("default");
  const [menu, setMenu] = useState(foodItems);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  // Filter + Sort Logic
  useEffect(() => {
    let filtered = [...foodItems];

    if (filter !== "all") {
      filtered = filtered.filter((item) => item.type === filter);
    }

    if (sort === "priceLow") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "priceHigh") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    setMenu(filtered);
  }, [filter, sort]);

  const addToCart = (item) => {
    toast.success(`${item.name} added to cart 🛒`);
  };

  return (
    <section className="py-12 px-6 bg-gradient-to-r from-amber-50 via-orange-100 to-amber-50">
      <div className="max-w-7xl mx-auto text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-900" data-aos="fade-up">
          🍴 Explore Our Menu
        </h2>
        <p className="text-gray-600 mt-2" data-aos="fade-up" data-aos-delay="200">
          Choose your favorite food and enjoy delicious meals anytime!
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div className="flex gap-2">
          <button
            className={`px-4 py-2 rounded-xl ${
              filter === "all" ? "bg-amber-600 text-white" : "bg-white shadow"
            }`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`px-4 py-2 rounded-xl ${
              filter === "veg" ? "bg-green-600 text-white" : "bg-white shadow"
            }`}
            onClick={() => setFilter("veg")}
          >
            Veg
          </button>
          <button
            className={`px-4 py-2 rounded-xl ${
              filter === "nonveg" ? "bg-red-600 text-white" : "bg-white shadow"
            }`}
            onClick={() => setFilter("nonveg")}
          >
            Non-Veg
          </button>
        </div>

        <select
          className="px-4 py-2 rounded-xl border shadow"
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort by</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      {/* Food Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {menu.map((item, idx) => (
          <div
            key={item.id}
            data-aos="zoom-in"
            data-aos-delay={idx * 100}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img src={item.img} alt={item.name} className="w-full h-40 object-cover" />
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-lg font-semibold text-amber-800">{item.name}</h3>
              <p className="text-amber-700 font-bold">₹{item.price}</p>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-yellow-500" />
                <span className="text-sm text-gray-600">{item.rating}</span>
              </div>
              <button
                onClick={() => addToCart(item)}
                className="mt-2 px-4 py-2 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

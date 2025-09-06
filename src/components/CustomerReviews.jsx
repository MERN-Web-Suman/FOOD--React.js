import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import AOS from "aos";
import toast from "react-hot-toast";

const reviews = [
  {
    id: 1,
    name: "Ravi Sharma",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    shortComment: "Amazing food and fast delivery! Highly recommend 🍕.",
    fullComment:
      "Amazing food and fast delivery! Highly recommend 🍕. The pizza was hot and fresh, and the delivery was on time. Customer support was excellent!",
  },
  {
    id: 2,
    name: "Neha Singh",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 4,
    shortComment: "Tasty meals and great packaging. Will order again 👍.",
    fullComment:
      "Tasty meals and great packaging. Will order again 👍. Loved the hygiene and the flavors were perfect. Easy to order using the app.",
  },
  {
    id: 3,
    name: "Amit Kumar",
    photo: "https://randomuser.me/api/portraits/men/56.jpg",
    rating: 5,
    shortComment: "Excellent service and delicious food! ⭐⭐⭐⭐⭐",
    fullComment:
      "Excellent service and delicious food! ⭐⭐⭐⭐⭐ The variety was amazing, and the taste exceeded expectations. Definitely ordering weekly now.",
  },
];

const CustomerReviews = () => {
  const [modalReview, setModalReview] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const handleToast = (name) => {
    toast.success(`Thanks for checking ${name}'s review!`);
  };

  const openModal = (review) => {
    setModalReview(review);
    handleToast(review.name);
  };

  const closeModal = () => setModalReview(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }],
  };

  return (
    <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 py-12 px-4 md:px-20">
      <h2
        className="text-4xl font-bold text-white text-center mb-12"
        data-aos="fade-up"
      >
        What Our Customers Say
      </h2>
      <Slider {...settings}>
        {reviews.map((review) => (
          <div key={review.id} className="px-4">
            <div
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 cursor-pointer"
              data-aos="zoom-in"
              onClick={() => openModal(review)}
            >
              <div className="flex items-center mb-4">
                <img
                  src={review.photo}
                  alt={review.name}
                  className="w-16 h-16 rounded-full border-2 border-pink-500 animate-bounce"
                />
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-gray-800">{review.name}</h3>
                  <div className="flex text-yellow-400 animate-pulse">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">{review.shortComment}</p>
            </div>
          </div>
        ))}
      </Slider>

      {/* Modal Popup */}
      {modalReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-4 relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-xl font-bold"
            >
              &times;
            </button>
            <div className="flex items-center mb-4">
              <img
                src={modalReview.photo}
                alt={modalReview.name}
                className="w-16 h-16 rounded-full border-2 border-pink-500"
              />
              <div className="ml-4">
                <h3 className="text-xl font-semibold text-gray-800">{modalReview.name}</h3>
                <div className="flex text-yellow-400">
                  {Array.from({ length: modalReview.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-700">{modalReview.fullComment}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerReviews;

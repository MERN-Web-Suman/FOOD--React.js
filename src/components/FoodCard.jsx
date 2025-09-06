import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const FoodCard = ({ food }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <img src={food.img} alt={food.name} className="w-full h-32 object-cover rounded-lg" />
      <h3 className="mt-2 font-semibold">{food.name}</h3>
      <p className="text-orange-600">₹{food.price}</p>
      <button onClick={() => addToCart(food)} className="mt-2 w-full bg-orange-600 text-white py-1 rounded-lg hover:bg-orange-700 transition">
        Add to Cart
      </button>
    </div>
  );
};

export default FoodCard;

import { useCart } from "../context/CartContext";

export default function DishCard({ dish }) {
  const { cart, updateCart } = useCart();
  const count = cart[dish.dish_id] || 0;

  return (
    <div className="bg-white p-4 flex justify-between border rounded-sm">
      <div className="flex-1 pr-4">
        <div className="flex ">
        {/* Veg / Non-Veg Icon */}
        <div
          className={`w-4 h-4 border mb-2 flex items-center justify-center mt-1 ${
            dish.dish_Type === 2 ? "border-green-600" : "border-red-600"
          }`}
          
        >
          <div
            className={`w-2 h-2 rounded-full ${
              dish.dish_Type === 2 ? "bg-green-600" : "bg-red-600"
            }`}
          />
        </div>
        <h2 className="font-bold text-base ms-2">
          {dish.dish_name}
        </h2>
        </div>

        <div className="flex justify-between text-sm mt-1">
          <span className="font-semibold">
            {dish.dish_currency} {dish.dish_price}
          </span>
          <span className="text-gray-500 font-semibold">
            {dish.dish_calories} calories
          </span>
        </div>

        <p className="text-sm text-gray-500 mt-2">
          {dish.dish_description}
        </p>

        

        {dish.dish_Availability ? (
          <div className="flex items-center gap-4 mt-3 bg-green-500 text-white w-fit px-4 py-1 rounded-full">
            <button
              onClick={() => updateCart(dish.dish_id, "remove")}
            >
              -
            </button>

            <span>{count}</span>

            <button
              onClick={() => updateCart(dish.dish_id, "add")}
            >
              +
            </button>
          </div>
        ) : (
          <p className="text-red-500 mt-2 text-sm">
            Not available
          </p>
        )}

        {dish.addonCat.length > 0 && (
          <p className="text-red-500 text-sm mt-1">
            Customizations available
          </p>
        )}
      </div>

      <img
        src={dish.dish_image}
        alt={dish.dish_name}
        className="w-20 h-20 object-cover rounded"
      />
    </div>
  );
}

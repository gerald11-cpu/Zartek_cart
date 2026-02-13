import { useCart } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function Header() {
  const { totalCount } = useCart();

  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="max-w-8xl mx-auto flex items-center justify-between h-14 px-4">

        {/* LEFT */}
        <h1 className="text-lg font-medium text-gray-700">
          UNI Resto Cafe
        </h1>

        {/* RIGHT */}
        <div className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer">
          
          <span className="hover:text-black">My Orders</span>

          <div className="relative">
            <ShoppingCart size={20} className="text-gray-700" />

            {totalCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-semibold">
                {totalCount}
              </span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

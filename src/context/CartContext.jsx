import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({});

  const updateCart = (dishId, type) => {
    setCart((prev) => {
      const current = prev[dishId] || 0;
      const newCount =
        type === "add" ? current + 1 : Math.max(current - 1, 0);

      return { ...prev, [dishId]: newCount };
    });
  };

  const totalCount = Object.values(cart).reduce(
    (acc, val) => acc + val,
    0
  );

  return (
    <CartContext.Provider value={{ cart, updateCart, totalCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

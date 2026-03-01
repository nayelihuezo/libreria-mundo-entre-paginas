"use client";
import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    if (confirm("¿Seguro que desea eliminar el producto?")) {
      setCart(cart.filter(p => p.id !== id));
    }
  };

  const clearCart = () => {
    if (confirm("¿Seguro que desea vaciar el carrito?")) {
      setCart([]);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}
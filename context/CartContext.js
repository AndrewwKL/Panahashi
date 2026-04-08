import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart(prev => {
      // Si ya existe mismo producto + misma hora → suma cantidad
      const existing = prev.find(
        item =>
          item.id === product.id &&
          item.pickupTime === product.pickupTime
      );

      if (existing) {
        return prev.map(item =>
          item.id === product.id &&
          item.pickupTime === product.pickupTime
            ? { ...item, qty: item.qty + product.qty }
            : item
        );
      }

      return [...prev, product];
    });
  };

  const updateQty = (id, pickupTime, qty) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id && item.pickupTime === pickupTime
          ? { ...item, qty: Math.max(1, qty) }
          : item
      )
    );
  };

  const removeItem = (id, pickupTime) => {
    setCart(prev =>
      prev.filter(item => !(item.id === id && item.pickupTime === pickupTime))
    );
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}
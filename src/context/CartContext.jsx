import React, { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // {id,title,price,qty,image}

  const add = (product, qty = 1) => {
    setItems(prev => {
      const found = prev.find(i => i.id === product.id);
      if (found) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { id: product.id, title: product.title, price: product.price, image: product.image, qty }];
    });
  };

  const remove = id => setItems(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, qty) => setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i));
  const clear = () => setItems([]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const gst = Math.round(subtotal * 0.18);
    const shipping = subtotal > 2999 ? 0 : (subtotal === 0 ? 0 : 99);
    const total = subtotal + gst + shipping;
    return { subtotal, gst, shipping, total };
  }, [items]);

  return (
    <CartContext.Provider value={{ items, add, remove, updateQty, clear, totals }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

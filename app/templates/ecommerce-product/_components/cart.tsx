"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

interface CartValue {
  count: number;
  addedId: string | null;
  addToCart: (id: string, amount?: number) => void;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) clearTimeout(resetTimer.current);
    };
  }, []);

  const addToCart = useCallback((id: string, amount = 1) => {
    setCount((current) => current + amount);
    setAddedId(id);
    if (resetTimer.current !== null) clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setAddedId(null), 1300);
  }, []);

  return <CartContext.Provider value={{ count, addedId, addToCart }}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'ns_gift_hub_cart';

function loadCart() {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch { /* ignore storage errors */ }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  // Persist to localStorage
  useEffect(() => {
    saveCart(items);
  }, [items]);

  const addToCart = useCallback((item) => {
    setItems((prev) => {
      // Generate a unique cart item ID
      const cartItem = {
        ...item,
        cart_id: Date.now() + Math.random(),
      };
      return [...prev, cartItem];
    });
  }, []);

  const removeFromCart = useCallback((cartId) => {
    setItems((prev) => prev.filter((item) => item.cart_id !== cartId));
  }, []);

  const updateQuantity = useCallback((cartId, newQuantity) => {
    setItems((prev) =>
      prev.map((item) =>
        item.cart_id === cartId
          ? { ...item, quantity: Math.max(1, newQuantity), total_price: item.unit_price * Math.max(1, newQuantity) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const cartTotal = items.reduce((sum, item) => sum + item.total_price, 0);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

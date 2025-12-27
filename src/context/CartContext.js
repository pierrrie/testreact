import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (productId, colorId, sizeId) => {
    const itemKey = `${productId}-${colorId}-${sizeId}`;
    
    const exists = cartItems.some(item => item.key === itemKey);
    
    if (!exists) {
      setCartItems(prevItems => [
        ...prevItems,
        {
          key: itemKey,
          productId,
          colorId,
          sizeId
        }
      ]);
    }
  };

  const removeFromCart = (itemKey) => {
    setCartItems(prevItems => prevItems.filter(item => item.key !== itemKey));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
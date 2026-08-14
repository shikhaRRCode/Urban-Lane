import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children, userId }) => {
  // Use a user-specific storage key so each user has their own isolated cart
  const storageKey = userId ? `cart_${userId}` : "cart_guest";

  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem(storageKey);
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // When the user changes (login/logout), reload the correct cart from storage
  useEffect(() => {
    const savedCart = localStorage.getItem(storageKey);
    setCartItems(savedCart ? JSON.parse(savedCart) : []);
  }, [storageKey]);

  // Whenever cart changes, persist it under the correct user-specific key
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cartItems));
  }, [cartItems, storageKey]);

  const addToCart = (product, qty = 1, size = null, color = null) => {
    setCartItems((prev) => {
      const existingItemIndex = prev.findIndex(
        (item) => item.product_code === product.product_code && item.size === size && item.color === color
      );

      if (existingItemIndex >= 0) {
        // If already exists, increment quantity
        const newCart = [...prev];
        newCart[existingItemIndex].qty += qty;
        return newCart;
      } else {
        // Add new item
        return [...prev, { ...product, qty, size, color }];
      }
    });
  };

  const removeFromCart = (product_code, size, color) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product_code === product_code && item.size === size && item.color === color)
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const updateQuantity = (product_code, size, color, newQty) => {
    if (newQty < 1) return; // Prevent less than 1
    setCartItems((prev) =>
      prev.map((item) =>
        item.product_code === product_code && item.size === size && item.color === color
          ? { ...item, qty: newQty }
          : item
      )
    );
  };

  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

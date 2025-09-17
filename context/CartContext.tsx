

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { CartItem, Product, Course, Workshop } from '../types';

/**
 * Interface for the cart context value.
 */
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Product | Course | Workshop) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

/**
 * Context object for the shopping cart.
 */
export const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * Provides cart state and actions to its children.
 * @param {object} props - The component props.
 * @param {ReactNode} props.children - The child components to render.
 */
export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const localData = window.localStorage.getItem('cart');
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Could not parse cart from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (itemToAdd: Product | Course | Workshop) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === itemToAdd.id);
      if (existingItem) {
        // For workshops, don't allow quantity to exceed available spots
        if (itemToAdd.type === 'workshop') {
            const newQuantity = existingItem.quantity + 1;
            if (newQuantity > itemToAdd.spotsAvailable) {
                alert(`Der er desværre kun ${itemToAdd.spotsAvailable} pladser tilbage på denne workshop.`);
                return prevItems;
            }
        }
        return prevItems.map(item =>
          item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...itemToAdd, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item => {
          if (item.id === itemId) {
             // For workshops, check against available spots
            if (item.type === 'workshop' && quantity > item.spotsAvailable) {
                alert(`Maksimalt antal pladser for denne workshop er ${item.spotsAvailable}.`);
                return { ...item, quantity: item.spotsAvailable };
            }
            return { ...item, quantity };
          }
          return item;
        })
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
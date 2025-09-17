
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Custom hook for accessing the shopping cart context.
 * Throws an error if used outside of a CartProvider.
 * @returns The cart context value.
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

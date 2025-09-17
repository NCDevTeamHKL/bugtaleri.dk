import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import Button from '../components/common/Button';

/**
 * The shopping cart page.
 */
const CartPage: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [removingItemId, setRemovingItemId] = useState<string | null>(null);
  const [updatedItemId, setUpdatedItemId] = useState<string | null>(null);

  const handleRemoveItem = (itemId: string) => {
    setRemovingItemId(itemId);
    setTimeout(() => {
      removeFromCart(itemId);
      setRemovingItemId(null);
    }, 300); // Duration should match animation
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    updateQuantity(itemId, quantity);
    setUpdatedItemId(itemId);
    setTimeout(() => {
      setUpdatedItemId(null);
    }, 500); // Duration of highlight animation
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center bg-white p-12 rounded-lg shadow-xl">
        <h1 className="text-3xl font-bold font-sans text-brand-dark mb-4">Din indkøbskurv er tom</h1>
        <p className="text-gray-600 mb-8">Du har endnu ikke tilføjet nogle varer. Gå på opdagelse i vores webshop!</p>
        <Link to="/shop">
          <Button>Gå til Webshop</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .item-row {
          transition: opacity 0.3s ease-out, max-height 0.3s ease-out, transform 0.3s ease-out, padding 0.3s ease-out;
          max-height: 120px; /* Adjust as needed */
          transform: scale(1);
        }
        .item-row.removing {
          opacity: 0;
          max-height: 0;
          transform: scale(0.95);
          padding-top: 0;
          padding-bottom: 0;
          border-width: 0;
        }
        @keyframes highlight {
          0% { background-color: transparent; }
          50% { background-color: rgba(255, 209, 102, 0.3); } /* brand-accent with opacity */
          100% { background-color: transparent; }
        }
        .item-row.updated {
          animation: highlight 0.5s ease-in-out;
        }
      `}</style>
      <div className="bg-white p-4 sm:p-8 rounded-lg shadow-xl">
        <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-8">Indkøbskurv</h1>
        <div className="space-y-4 mb-8">
          {cartItems.map(item => (
            <div 
              key={item.id} 
              className={`
                item-row
                flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-4
                ${removingItemId === item.id ? 'removing' : ''}
                ${updatedItemId === item.id ? 'updated' : ''}
              `}
            >
              <div className="flex items-center w-full sm:w-auto flex-grow mb-4 sm:mb-0">
                <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md mr-4" />
                <div className="flex-grow">
                  <h2 className="font-bold text-lg">{item.name}</h2>
                  <p className="text-gray-600">{item.price.toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}</p>
                </div>
              </div>
              <div className="flex items-center justify-between w-full sm:w-auto space-x-4 pl-24 sm:pl-0">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value, 10))}
                  className="w-16 text-center border rounded-md p-2 bg-white text-brand-dark focus:ring-brand-accent focus:border-brand-accent"
                  aria-label={`Antal for ${item.name}`}
                />
                <button 
                  onClick={() => handleRemoveItem(item.id)} 
                  className="text-brand-red hover:opacity-75"
                  aria-label={`Fjern ${item.name}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-right mb-8">
          <h2 className="text-2xl font-bold font-sans text-brand-dark">
            Total: {cartTotal.toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row justify-between space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="danger" onClick={clearCart} className="w-full sm:w-auto">Tøm Kurv</Button>
          <Link to="/checkout" className="w-full sm:w-auto">
            <Button className="w-full">Gå til Kassen</Button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default CartPage;
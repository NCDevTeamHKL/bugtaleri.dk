import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CookieBanner from '../common/CookieBanner';

/**
 * Et lille, diskret frimurersymbol (vinkel og passer).
 * Dette er en dekorativ detalje, som er skjult for skærmlæsere.
 */
const FreemasonSymbol = () => (
    <div 
      className="fixed bottom-2 right-2 z-40 opacity-20 hover:opacity-50 transition-opacity duration-300"
      aria-hidden="true"
    >
      <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 100 100" 
          className="w-4 h-4 text-brand-dark" 
          fill="currentColor" 
      >
        {/* Compasses */}
        <path d="M50,10 L95,85 L85,85 L50,25 L15,85 L5,85 Z" />
        {/* Square */}
        <path d="M20,80 L80,80 L80,70 L30,70 L30,30 L20,30 Z" />
      </svg>
    </div>
);


/**
 * Main layout component for the application.
 * It includes the header, footer, and a main content area where routed pages are rendered via <Outlet>.
 */
const Layout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
      <FreemasonSymbol />
    </div>
  );
};

export default Layout;
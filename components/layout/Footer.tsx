import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The application footer.
 */
const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold text-brand-accent font-sans mb-4">Bugtaleri.dk</h3>
            <p className="text-gray-400">Underholdning for alle aldre.</p>
            <p className="text-gray-400 mt-2">CVR: 12345678</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/shows" className="hover:text-brand-blue transition-colors">Shows</Link></li>
              <li><Link to="/courses" className="hover:text-brand-blue transition-colors">Kurser</Link></li>
              <li><Link to="/shop" className="hover:text-brand-blue transition-colors">Webshop</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-brand-blue transition-colors">Privatlivspolitik</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Bugtaleri.dk. Alle rettigheder forbeholdes.</p>
          <p className="mt-2">Sponseret af NordiCore</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
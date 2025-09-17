import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';

const BugtaleriLogo = () => (
    <Link to="/" className="text-brand-dark hover:text-brand-blue transition-colors">
        <svg width="150" height="40" viewBox="0 0 150 40" xmlns="http://www.w3.org/2000/svg" aria-label="Bugtaleri.dk">
             <text
                x="0"
                y="30"
                fontFamily="'Baloo 2', sans-serif"
                fontSize="28"
                fontWeight="800"
                fill="currentColor"
            >
                Bugtaleri
            </text>
        </svg>
    </Link>
);

const FacebookIcon = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
);

const InstagramIcon = () => (
     <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#E4405F" aria-hidden="true">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049 1.064.218 1.791.465 2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.797 2.013 10.15 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.75-9.25a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z" clipRule="evenodd" />
    </svg>
);

const LinkedInIcon = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
);

const YouTubeIcon = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#FF0000" aria-hidden="true">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
    </svg>
);

/**
 * The application header, containing navigation and user-specific controls.
 */
const Header: React.FC = () => {
  const { cartCount } = useCart();
  const { isAuthenticated } = useAuth();

  const navLinkClasses = ({ isActive }: { isActive: boolean }): string => 
    `text-lg font-semibold transition-colors duration-200 hover:text-brand-blue ${isActive ? 'text-brand-blue' : 'text-brand-dark'}`;
  
  const socialIconClass = "transition-transform duration-200 hover:scale-110";

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex items-center space-x-6">
            <BugtaleriLogo />
            <div className="hidden md:flex items-center space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={socialIconClass}><FacebookIcon /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={socialIconClass}><InstagramIcon /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={socialIconClass}><LinkedInIcon /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className={socialIconClass}><YouTubeIcon /></a>
            </div>
          </div>

          <div className="hidden md:flex justify-center flex-grow">
            <div className="flex items-baseline space-x-8">
              <NavLink to="/" className={navLinkClasses} end>Hjem</NavLink>
              <NavLink to="/shows" className={navLinkClasses}>Shows</NavLink>
              <NavLink to="/portfolio" className={navLinkClasses}>Portfolio</NavLink>
              <NavLink to="/courses" className={navLinkClasses}>Kurser</NavLink>
              <NavLink to="/shop" className={navLinkClasses}>Webshop</NavLink>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link to={isAuthenticated ? "/dashboard" : "/login"} className="text-brand-dark hover:text-brand-blue transition-colors">
              <UserIcon />
            </Link>
            <Link to="/cart" className="relative text-brand-dark hover:text-brand-blue transition-colors">
              <CartIcon />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-accent text-brand-dark text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>
      </nav>
    </header>
  );
};

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

export default Header;
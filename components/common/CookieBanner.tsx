
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

/**
 * A banner for cookie consent, which can be dismissed and remembered.
 */
const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-brand-dark text-white p-4 shadow-lg z-50 transform transition-transform duration-500 ease-in-out" style={{ transform: isVisible ? 'translateY(0)' : 'translateY(100%)' }}>
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between">
        <p className="text-sm mb-4 sm:mb-0">
          Vi bruger cookies for at forbedre din oplevelse. Læs mere i vores{' '}
          <Link to="/privacy-policy" className="underline hover:text-brand-accent">
            privatlivspolitik
          </Link>.
        </p>
        <Button onClick={handleAccept} className="px-4 py-2 text-base">
          Jeg forstår
        </Button>
      </div>
    </div>
  );
};

export default CookieBanner;
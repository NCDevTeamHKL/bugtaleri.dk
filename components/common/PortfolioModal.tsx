import React, { useState, useEffect } from 'react';
import type { PortfolioItem } from '../../types';

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: PortfolioItem[];
  startIndex: number;
}

const PortfolioModal: React.FC<PortfolioModalProps> = ({ isOpen, onClose, items, startIndex }) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  useEffect(() => {
    // Sync currentIndex with startIndex when modal is opened
    setCurrentIndex(startIndex);
  }, [startIndex, isOpen]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen) {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'ArrowLeft') handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex]);

  if (!isOpen || items.length === 0) {
    return null;
  }

  const currentItem = items[currentIndex];

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl h-full max-h-[90vh] flex flex-col md:flex-row overflow-hidden relative"
        onClick={e => e.stopPropagation()}
      >
        {/* Media Display Area */}
        <div className="w-full md:w-2/3 h-1/2 md:h-full bg-brand-dark flex items-center justify-center">
          {currentItem.type === 'image' ? (
            <img src={currentItem.imageUrl} alt={currentItem.title} className="object-contain max-w-full max-h-full" />
          ) : (
            <video src={currentItem.videoUrl} poster={currentItem.imageUrl} controls className="object-contain max-w-full max-h-full">
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        {/* Information Area */}
        <div className="w-full md:w-1/3 h-1/2 md:h-full p-6 flex flex-col overflow-y-auto">
          <h3 className="text-2xl font-bold font-sans text-brand-dark mb-2">
            {currentItem.title}
            <span className="text-lg font-semibold text-gray-500 ml-2">({currentItem.year})</span>
          </h3>
          <p className="text-gray-700 leading-relaxed flex-grow">{currentItem.description}</p>
          <div className="mt-4 text-center text-sm text-gray-500">
            {currentIndex + 1} / {items.length}
          </div>
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-2 right-2 bg-white text-brand-dark rounded-full h-10 w-10 flex items-center justify-center text-2xl font-bold hover:bg-gray-200 transition shadow-lg z-10"
          aria-label="Luk portfolio"
        >
          &times;
        </button>

        {/* Navigation Buttons */}
        <button 
          onClick={handlePrev} 
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 text-brand-dark rounded-full h-12 w-12 flex items-center justify-center text-3xl font-bold hover:bg-opacity-75 transition"
          aria-label="Forrige element"
        >
          &#8249;
        </button>
        <button 
          onClick={handleNext} 
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 text-brand-dark rounded-full h-12 w-12 flex items-center justify-center text-3xl font-bold hover:bg-opacity-75 transition"
          aria-label="Næste element"
        >
          &#8250;
        </button>
      </div>
    </div>
  );
};

export default PortfolioModal;
import React, { useState, useEffect } from 'react';

interface GalleryProps {
  images: string[];
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedImageIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedImageIndex(null);
  };

  const showNextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prevIndex) => (prevIndex! + 1) % images.length);
    }
  };

  const showPrevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prevIndex) => (prevIndex! - 1 + images.length) % images.length);
    }
  };
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen) {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'ArrowLeft') showPrevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedImageIndex]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);


  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <div key={index} className="overflow-hidden rounded-lg shadow-md cursor-pointer group" onClick={() => openModal(index)}>
            <img 
              src={src} 
              alt={`Galleri billede ${index + 1}`} 
              className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        ))}
      </div>

      {isOpen && selectedImageIndex !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <img 
              src={images[selectedImageIndex]} 
              alt={`Galleri billede ${selectedImageIndex + 1}`} 
              className="object-contain max-w-full max-h-[90vh] rounded-lg shadow-2xl"
            />
            
            <div className="absolute -top-4 -right-4 flex space-x-2">
                <a
                  href={images[selectedImageIndex]}
                  download={`Bugtaleri-Galleri-${selectedImageIndex + 1}.jpg`}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white text-brand-dark rounded-full h-10 w-10 flex items-center justify-center hover:bg-gray-200 transition shadow-lg"
                  aria-label="Download billede"
                  title="Download billede"
                >
                  <DownloadIcon />
                </a>
                <button 
                  onClick={closeModal} 
                  className="bg-white text-brand-dark rounded-full h-10 w-10 flex items-center justify-center text-2xl font-bold hover:bg-gray-200 transition shadow-lg"
                  aria-label="Luk galleri"
                >
                  &times;
                </button>
            </div>
            
            <button 
                onClick={showPrevImage} 
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 bg-white bg-opacity-50 text-brand-dark rounded-full h-12 w-12 flex items-center justify-center text-3xl font-bold hover:bg-opacity-75 transition"
                aria-label="Forrige billede"
            >
                &#8249;
            </button>

            <button 
                onClick={showNextImage} 
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 bg-white bg-opacity-50 text-brand-dark rounded-full h-12 w-12 flex items-center justify-center text-3xl font-bold hover:bg-opacity-75 transition"
                aria-label="Næste billede"
            >
                &#8250;
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
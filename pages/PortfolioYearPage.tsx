import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PORTFOLIO_ITEMS } from '../constants';
import NotFoundPage from './NotFoundPage';
import PortfolioModal from '../components/common/PortfolioModal';

// Helper to determine the grid span for collage effect
const getGridSpanClass = (index: number) => {
    // Make every 4th item larger on larger screens
    if (index % 4 === 1) {
        return "md:col-span-2 md:row-span-2";
    }
    return "col-span-1 row-span-1";
};

const VideoPlayIcon = () => (
    <svg className="absolute inset-0 m-auto h-16 w-16 text-white opacity-80" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);

/**
 * Page displaying portfolio items for a specific year in a collage.
 */
const PortfolioYearPage: React.FC = () => {
    const { year } = useParams<{ year: string }>();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedItemIndex, setSelectedItemIndex] = useState(0);

    const numericYear = year ? parseInt(year, 10) : NaN;
    const itemsForYear = MOCK_PORTFOLIO_ITEMS.filter(item => item.year === numericYear);

    if (isNaN(numericYear) || itemsForYear.length === 0) {
        return <NotFoundPage />;
    }
    
    const openModal = (index: number) => {
        setSelectedItemIndex(index);
        setIsModalOpen(true);
    };

    return (
        <>
            <div className="space-y-8">
                <div className="text-center">
                    <Link to="/portfolio" className="text-brand-blue hover:underline mb-4 inline-block">&larr; Tilbage til oversigt</Link>
                    <h1 className="text-5xl font-extrabold text-brand-dark font-sans mb-2">Portfolio {year}</h1>
                    <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                        Et kig på Sines shows og arbejde fra år {year}.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
                    {itemsForYear.map((item, index) => (
                        <div
                            key={item.id}
                            className={`relative rounded-lg shadow-lg overflow-hidden cursor-pointer group ${getGridSpanClass(index)}`}
                            onClick={() => openModal(index)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openModal(index)}
                        >
                            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <h3 className="font-bold font-sans">{item.title}</h3>
                            </div>
                            {item.type === 'video' && <VideoPlayIcon />}
                        </div>
                    ))}
                </div>
            </div>

            <PortfolioModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                items={itemsForYear}
                startIndex={selectedItemIndex}
            />
        </>
    );
};

export default PortfolioYearPage;
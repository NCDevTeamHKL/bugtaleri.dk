import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PORTFOLIO_ITEMS } from '../constants';

/**
 * Page displaying the portfolio organized by year.
 */
const PortfolioPage: React.FC = () => {
  // Group portfolio items by year
  const portfolioByYear = MOCK_PORTFOLIO_ITEMS.reduce((acc, item) => {
    const year = item.year;
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(item);
    return acc;
  }, {} as Record<number, typeof MOCK_PORTFOLIO_ITEMS>);

  // Get sorted years in descending order
  const sortedYears = Object.keys(portfolioByYear).map(Number).sort((a, b) => b - a);

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold text-brand-dark font-sans mb-4">Sines Portfolio</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Tag en rejse gennem mere end 29 års uforglemmelig underholdning. Klik på et årstal for at se billeder og videoer fra shows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedYears.map(year => {
          const items = portfolioByYear[year];
          const representativeItem = items[0]; // Use the first item for the card image

          return (
            <Link 
              to={`/portfolio/${year}`} 
              key={year} 
              className="block bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="relative">
                <img className="w-full h-56 object-cover" src={representativeItem.imageUrl} alt={`Portfolio fra ${year}`} />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <h2 className="text-white text-5xl font-extrabold font-sans tracking-wider" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                    {year}
                  </h2>
                </div>
              </div>
              <div className="p-6">
                <p className="text-brand-dark font-semibold">
                  {items.length} {items.length > 1 ? 'elementer' : 'element'}
                </p>
                <p className="text-gray-600 text-sm mt-1">Klik for at se galleri fra {year}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default PortfolioPage;
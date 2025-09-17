import React from 'react';
import { Link } from 'react-router-dom';
import type { Workshop } from '../../types';

interface WorkshopCardProps {
  workshop: Workshop;
}

const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const LocationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

/**
 * A card component that displays a summary of an upcoming workshop.
 */
const WorkshopCard: React.FC<WorkshopCardProps> = ({ workshop }) => {
  const isSoldOut = workshop.spotsAvailable === 0;
  const workshopDate = new Date(workshop.date);
  const formattedDate = workshopDate.toLocaleDateString('da-DK', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <Link to={`/workshops/${workshop.id}`} className="flex flex-col flex-grow">
        <div className="relative">
            <img className="w-full h-48 object-cover" src={workshop.imageUrl} alt={workshop.name} />
            {isSoldOut && (
                <div className="absolute top-0 right-0 bg-brand-red text-white text-xs font-bold px-2 py-1 rounded-bl-lg">UDSOLGT</div>
            )}
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold font-sans text-brand-dark mb-2">{workshop.name}</h3>
          <p className="text-gray-600 flex-grow mb-4">{workshop.description}</p>
          
          <div className="space-y-2 mt-auto text-sm">
            <div className="flex items-center text-gray-700">
              <CalendarIcon />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <LocationIcon />
              <span>{workshop.location}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t flex justify-between items-center">
            <p className="text-xl font-bold text-brand-dark">
              {workshop.price.toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}
            </p>
            <span className={`font-semibold text-sm px-3 py-1 rounded-full ${
                isSoldOut
                ? 'bg-red-100 text-brand-red'
                : 'bg-green-100 text-brand-green'
            }`}>
              {isSoldOut ? 'Udsolgt' : `${workshop.spotsAvailable} ledige pladser`}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default WorkshopCard;

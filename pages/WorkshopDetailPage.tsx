import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Workshop } from '../types';
import { getWorkshopById } from '../api/courseApi';
import { useCart } from '../hooks/useCart';
import Button from '../components/common/Button';
import NotFoundPage from './NotFoundPage';
import Spinner from '../components/common/Spinner';

/**
 * Page showing details for a single workshop.
 */
const WorkshopDetailPage: React.FC = () => {
  const { workshopId } = useParams<{ workshopId: string }>();
  const [workshop, setWorkshop] = useState<Workshop | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadWorkshop = async () => {
      if (workshopId) {
        try {
          const foundWorkshop = await getWorkshopById(workshopId);
          setWorkshop(foundWorkshop);
        } catch (error) {
          console.error(`Failed to fetch workshop ${workshopId}`, error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
      }
    };
    loadWorkshop();
  }, [workshopId]);

  if (isLoading) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  if (!workshop) {
    return <NotFoundPage />;
  }
  
  const isSoldOut = workshop.spotsAvailable === 0;

  const handleSignUp = () => {
    if (workshop) {
      addToCart(workshop);
      alert(`Du har tilføjet "${workshop.name}" til din kurv! Gennemfør købet for at sikre din plads.`);
      navigate('/cart');
    }
  };

  const workshopDate = new Date(workshop.date);
  const formattedDate = workshopDate.toLocaleDateString('da-DK', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const formattedTime = workshopDate.toLocaleTimeString('da-DK', {
    hour: '2-digit', minute: '2-digit'
  });

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-4">{workshop.name}</h1>
          <p className="text-gray-700 leading-relaxed mb-8">{workshop.longDescription}</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
          <img src={workshop.imageUrl} alt={workshop.name} className="w-full rounded-lg mb-4" />
          <p className="text-4xl font-bold text-brand-dark text-center mb-6">
            {workshop.price.toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}
          </p>
          <ul className="space-y-3 text-gray-700 mb-6">
            <li className="flex items-center"><CalendarIcon/><span><strong>Dato:</strong> {formattedDate}</span></li>
            <li className="flex items-center"><ClockIcon/><span><strong>Tid:</strong> Kl. {formattedTime}</span></li>
            <li className="flex items-center"><LocationIcon/><span><strong>Sted:</strong> {workshop.location}</span></li>
            <li className="flex items-center">
              <UsersIcon/>
              <span className={isSoldOut ? 'text-brand-red' : 'text-brand-green'}>
                  <strong>Pladser:</strong> {isSoldOut ? 'Udsolgt' : `${workshop.spotsAvailable} ledige`}
              </span>
            </li>
          </ul>
          <Button onClick={handleSignUp} className="w-full" disabled={isSoldOut}>
            {isSoldOut ? 'Udsolgt' : 'Tilmeld dig'}
          </Button>
        </div>
      </div>
    </div>
  );
};

const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const LocationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a4 4 0 110-5.292" /></svg>;

export default WorkshopDetailPage;
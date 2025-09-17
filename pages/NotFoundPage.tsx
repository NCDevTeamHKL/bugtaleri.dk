import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

/**
 * A 404 Not Found page for non-existent routes.
 */
const NotFoundPage: React.FC = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-7xl font-extrabold text-brand-dark font-sans">404</h1>
      <h2 className="text-3xl font-bold text-brand-dark mt-4 font-sans">Side ikke fundet</h2>
      <p className="text-gray-600 mt-2 mb-8">Ups! Siden du leder efter, ser ud til at have gemt sig.</p>
      <Link to="/">
        <Button>Gå tilbage til forsiden</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
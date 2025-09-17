import React from 'react';
import type { Workshop } from '../../types';
import WorkshopCard from './WorkshopCard';

interface WorkshopListProps {
  workshops: Workshop[];
}

/**
 * Renders a grid of workshops.
 */
const WorkshopList: React.FC<WorkshopListProps> = ({ workshops }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {workshops.map(workshop => (
        <WorkshopCard key={workshop.id} workshop={workshop} />
      ))}
    </div>
  );
};

export default WorkshopList;

import React from 'react';
import { Link } from 'react-router-dom';
import type { Course } from '../../types';

interface CourseCardProps {
  course: Course;
}

/**
 * A card component that displays a summary of an online course.
 */
const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <Link to={`/courses/${course.id}`} className="flex flex-col flex-grow">
        <img className="w-full h-48 object-cover" src={course.imageUrl} alt={course.name} />
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold font-sans text-brand-dark mb-2">{course.name}</h3>
          <p className="text-gray-600 flex-grow mb-4">{course.description}</p>
          <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">
            <span>{course.videoCount} videoer</span>
            <span>{course.durationHours} timer</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CourseCard;
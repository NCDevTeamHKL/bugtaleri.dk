
import React from 'react';
import type { Course } from '../../types';
import CourseCard from './CourseCard';

interface CourseListProps {
  courses: Course[];
}

/**
 * Renders a grid of online courses.
 */
const CourseList: React.FC<CourseListProps> = ({ courses }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseList;

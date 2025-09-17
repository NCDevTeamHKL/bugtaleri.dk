import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CourseList from '../components/courses/CourseList';
import WorkshopList from '../components/courses/WorkshopList';
import Button from '../components/common/Button';
import { getCourses, getWorkshops } from '../api/courseApi';
import type { Course, Workshop } from '../types';
import Spinner from '../components/common/Spinner';

/**
 * The main page for learning opportunities, displaying all available courses and workshops.
 */
const CoursesPage: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [coursesData, workshopsData] = await Promise.all([
            getCourses(),
            getWorkshops()
        ]);
        setCourses(coursesData);
        setWorkshops(workshopsData);
      } catch (error) {
        console.error("Failed to fetch courses and workshops", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="space-y-20">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold text-brand-dark font-sans mb-4">Kurser & Workshops</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Uanset om du vil lære i dit eget tempo online eller deltage i en levende workshop, har vi noget for dig.
        </p>
      </div>
      
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          {/* Online Courses Section */}
          <section>
            <h2 className="text-4xl font-bold text-center text-brand-dark font-sans mb-10">Online Kurser</h2>
            <p className="text-center text-gray-600 max-w-xl mx-auto mb-10">
              Få livstidsadgang til vores dybdegående videokurser og lær bugtaleri, når og hvor det passer dig.
            </p>
            <CourseList courses={courses} />
          </section>

          {/* Upcoming Workshops Section */}
          <section>
            <h2 className="text-4xl font-bold text-center text-brand-dark font-sans mb-10">Kommende Workshops</h2>
            <p className="text-center text-gray-600 max-w-xl mx-auto mb-10">
                Mød Sine personligt og lær kunsten i et interaktivt og sjovt miljø. Begrænset antal pladser – tilmeld dig i dag!
            </p>
            <WorkshopList workshops={workshops} />
          </section>
        </>
      )}
    </div>
  );
};

export default CoursesPage;
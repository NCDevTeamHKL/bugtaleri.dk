import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Course } from '../types';
import { getCourseById } from '../api/courseApi';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import Button from '../components/common/Button';
import NotFoundPage from './NotFoundPage';
import Spinner from '../components/common/Spinner';

/**
 * Page showing details for a single online course.
 */
const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const [course, setCourse] = useState<Course | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadCourse = async () => {
      if (courseId) {
        try {
          const foundCourse = await getCourseById(courseId);
          setCourse(foundCourse);
        } catch (error) {
          console.error(`Failed to fetch course ${courseId}`, error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
      }
    };
    loadCourse();
  }, [courseId]);

  if (isLoading) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  if (!course) {
    return <NotFoundPage />;
  }

  const hasPurchased = user?.courseProgress.some(c => c.courseId === course.id);

  const handleAddToCart = () => {
    if (course) {
      addToCart(course);
      alert(`"${course.name}" blev tilføjet til kurven!`);
      navigate('/cart');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-4">{course.name}</h1>
          <p className="text-gray-700 leading-relaxed mb-8">{course.longDescription}</p>
          {hasPurchased && (
            <div className="bg-green-100 border-l-4 border-brand-green text-green-800 p-4 rounded-md" role="alert">
              <p className="font-bold">Du har allerede adgang til dette kursus.</p>
              <p>Du kan se kursusmaterialet på dit dashboard.</p>
            </div>
          )}
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
          <img src={course.imageUrl} alt={course.name} className="w-full rounded-lg mb-4" />
          <p className="text-4xl font-bold text-brand-dark text-center mb-6">
            {course.price.toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}
          </p>
          <ul className="space-y-3 text-gray-700 mb-6">
            <li className="flex items-center"><VideoIcon/><span>{course.videoCount} video lektioner</span></li>
            <li className="flex items-center"><ClockIcon/><span>{course.durationHours} timers materiale</span></li>
            <li className="flex items-center"><LifetimeIcon/><span>Livstidsadgang</span></li>
          </ul>
          {hasPurchased ? (
             <Button onClick={() => navigate('/dashboard')} className="w-full" variant="secondary">Gå til Dashboard</Button>
          ) : (
            <Button onClick={handleAddToCart} className="w-full">Læg i kurv</Button>
          )}
        </div>
      </div>
    </div>
  );
};

const VideoIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const LifetimeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>);

export default CourseDetailPage;

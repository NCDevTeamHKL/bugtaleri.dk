import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { MOCK_COURSES } from '../constants';
import Button from '../components/common/Button';

/**
 * The user dashboard, showing user information and purchased courses.
 */
const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return <div>Loading...</div>; // Should be protected by ProtectedRoute
  }

  const purchasedCoursesDetails = user.courseProgress.map(progressInfo => {
    const course = MOCK_COURSES.find(c => c.id === progressInfo.courseId);
    return { ...course, progress: progressInfo.progress };
  }).filter(course => course.id);


  return (
    <div className="bg-white p-8 rounded-lg shadow-xl">
      <div className="flex justify-between items-start mb-8">
        <div>
            <h1 className="text-4xl font-extrabold text-brand-dark font-sans">Velkommen, {user.name}!</h1>
            <p className="text-gray-600">Her er dit personlige overblik.</p>
        </div>
        <Button onClick={logout} variant="secondary">Log ud</Button>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-brand-dark font-sans mb-6">Dine Kurser</h2>
        {purchasedCoursesDetails.length > 0 ? (
          <div className="space-y-6">
            {purchasedCoursesDetails.map(course => (
              <div key={course.id} className="border p-4 rounded-lg bg-gray-50">
                <div className="flex items-center space-x-4 mb-4">
                    <img src={course.imageUrl} alt={course.name} className="w-24 h-24 object-cover rounded-md" />
                    <div className="flex-grow">
                      <h3 className="font-bold text-lg">{course.name}</h3>
                      <p className="text-sm text-gray-500">Du har adgang til alt kursusmaterialet.</p>
                      <Link to={`/courses/${course.id}`} className="text-brand-blue font-semibold mt-2 hover:underline inline-block">Fortsæt Kursus</Link>
                    </div>
                </div>
                {/* Progress Bar */}
                <div>
                    <div className="flex justify-between mb-1">
                        <span className="text-base font-medium text-brand-dark">Fremskridt</span>
                        <span className="text-sm font-medium text-brand-dark">{course.progress}% gennemført</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-brand-accent h-2.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
                    </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center bg-gray-50 p-8 rounded-lg">
            <p className="text-gray-700 mb-6">Du har endnu ikke adgang til nogle kurser.</p>
            <Link to="/courses">
                <Button>Udforsk vores kurser</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
import { MOCK_COURSES, MOCK_WORKSHOPS } from '../constants';
import type { Course, Workshop } from '../types';

/**
 * Simulates fetching all courses from an API.
 */
export const getCourses = (): Promise<Course[]> => {
  console.log('API Call: Fetching all courses...');
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('API Response: Courses received.');
      resolve(MOCK_COURSES);
    }, 500); // 500ms delay to simulate network
  });
};

/**
 * Simulates fetching a single course by its ID from an API.
 */
export const getCourseById = (id: string): Promise<Course | undefined> => {
  console.log(`API Call: Fetching course with id ${id}...`);
  return new Promise(resolve => {
    setTimeout(() => {
      const course = MOCK_COURSES.find(c => c.id === id);
      console.log('API Response: Course received.', course);
      resolve(course);
    }, 500);
  });
};

/**
 * Simulates fetching all workshops from an API.
 */
export const getWorkshops = (): Promise<Workshop[]> => {
  console.log('API Call: Fetching all workshops...');
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('API Response: Workshops received.');
      resolve(MOCK_WORKSHOPS);
    }, 500); // 500ms delay to simulate network
  });
};

/**
 * Simulates fetching a single workshop by its ID from an API.
 */
export const getWorkshopById = (id: string): Promise<Workshop | undefined> => {
  console.log(`API Call: Fetching workshop with id ${id}...`);
  return new Promise(resolve => {
    setTimeout(() => {
      const workshop = MOCK_WORKSHOPS.find(w => w.id === id);
      console.log('API Response: Workshop received.', workshop);
      resolve(workshop);
    }, 500);
  });
};
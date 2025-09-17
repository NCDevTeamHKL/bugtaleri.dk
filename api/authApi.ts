import { MOCK_COURSES } from '../constants';
import type { User } from '../types';

// Helper function to get users from localStorage
const getUsersFromStorage = (): User[] => {
  try {
    const storedUsers = window.localStorage.getItem('mock_users_db');
    if (storedUsers) {
      return JSON.parse(storedUsers);
    }
  } catch (e) {
    console.error("Failed to parse users from localStorage", e);
  }
  // Default user if storage is empty or corrupt
  return [
    {
        id: 'user_123',
        name: 'Test Bruger',
        email: 'test@bugtaleri.dk',
        courseProgress: [
            { courseId: MOCK_COURSES[0].id, progress: 75 },
        ],
    }
  ];
};

// Helper function to save users to localStorage
const saveUsersToStorage = (users: User[]) => {
  try {
    window.localStorage.setItem('mock_users_db', JSON.stringify(users));
  } catch (e) {
    console.error("Failed to save users to localStorage", e);
  }
};


// Initialize mock database from localStorage or with default
let MOCK_USERS: User[] = getUsersFromStorage();
// Ensure the initial state is saved if it wasn't there
if (!window.localStorage.getItem('mock_users_db')) {
    saveUsersToStorage(MOCK_USERS);
}


// --- Simulated API Functions ---

/**
 * Simulates logging in a user. In a real app, this would return a JWT.
 */
export const apiLogin = (email: string, pass: string): Promise<{ token: string; user: User }> => {
  console.log(`API Call: Attempting login for ${email}`);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // In a real app, you'd validate the password hash. Here we just check the email.
      const foundUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (foundUser && pass) { // Simple check, password isn't validated
        console.log('API Response: Login successful for', foundUser.name);
        // Create a fake JWT-like token. In a real app, this is done on the server.
        const token = `fake-jwt-token-for-${foundUser.id}`;
        resolve({ token, user: foundUser });
      } else {
        console.log('API Response: Login failed.');
        reject(new Error('Ugyldig email eller adgangskode.'));
      }
    }, 1000);
  });
};

/**
 * Simulates registering a new user.
 */
export const apiRegister = (name: string, email: string, pass: string, courseCode: string): Promise<{ token: string, user: User }> => {
  console.log(`API Call: Attempting registration for ${email}`);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (MOCK_USERS.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return reject(new Error('En bruger med denne email findes allerede.'));
      }
      
      const courseProgress: { courseId: string; progress: number }[] = [];

      if (courseCode) {
        if (!courseCode.toUpperCase().startsWith('BUG-') || courseCode.length < 8) {
            return reject(new Error('Ugyldig kursuskode. Koden skal starte med "BUG-" og have mindst 8 tegn.'));
        }
        const unlockedCourse = MOCK_COURSES[0]; // Simulate unlocking the first course
        if (unlockedCourse) {
            courseProgress.push({ courseId: unlockedCourse.id, progress: 0 });
        }
      }

      const newUser: User = {
        id: `user_${Date.now()}`,
        name: name,
        email: email,
        courseProgress: courseProgress,
      };
      
      MOCK_USERS.push(newUser); // Add to our mock DB
      saveUsersToStorage(MOCK_USERS); // Persist the new user
      
      const token = `fake-jwt-token-for-${newUser.id}`;
      
      console.log('API Response: Registration successful for', newUser.name);
      resolve({ token, user: newUser });
    }, 1500);
  });
};

/**
 * Simulates fetching user data based on a stored token.
 */
export const getUserByToken = (token: string): Promise<User | null> => {
    console.log(`API Call: Validating token and fetching user...`);
    return new Promise(resolve => {
        setTimeout(() => {
            if (token && token.startsWith('fake-jwt-token-for-')) {
                const userId = token.replace('fake-jwt-token-for-', '');
                const user = MOCK_USERS.find(u => u.id === userId);
                if (user) {
                    console.log('API Response: Token valid. User found:', user.name);
                    resolve(user);
                    return;
                }
            }
            console.log('API Response: Token invalid or user not found.');
            resolve(null);
        }, 300);
    });
};
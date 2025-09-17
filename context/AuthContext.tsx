import React, { createContext, useState, ReactNode, useEffect } from 'react';
import type { User } from '../types';
import { apiLogin, apiRegister, getUserByToken } from '../api/authApi';

/**
 * Interface for the authentication context value.
 */
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string, courseCode: string) => Promise<void>;
  logout: () => void;
  addPurchasedCourses: (courseIds: string[]) => void;
}

/**
 * Context object for authentication.
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Provides authentication state and actions to its children.
 * @param {object} props - The component props.
 * @param {ReactNode} props.children - The child components to render.
 */
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Used to check for existing session

  useEffect(() => {
    const validateSession = async () => {
      try {
        const token = window.localStorage.getItem('authToken');
        if (token) {
          const userFromToken = await getUserByToken(token);
          if (userFromToken) {
            setUser(userFromToken);
          }
        }
      } catch (error) {
        console.error("Session validation failed", error);
        window.localStorage.removeItem('authToken'); // Clear invalid token
      } finally {
        setIsLoading(false);
      }
    };

    validateSession();
  }, []);


  /**
   * Logs a user in by calling the API and storing the returned token.
   */
  const login = async (email: string, pass: string): Promise<void> => {
    const { token, user } = await apiLogin(email, pass);
    setUser(user);
    window.localStorage.setItem('authToken', token);
  };

  /**
   * Registers a new user via the API and logs them in.
   */
  const register = async (name: string, email: string, pass: string, courseCode: string): Promise<void> => {
    const { token, user } = await apiRegister(name, email, pass, courseCode);
    setUser(user);
    window.localStorage.setItem('authToken', token);
  };

  /**
   * Logs the user out by clearing state, token, and redirecting to the homepage.
   */
  const logout = () => {
    setUser(null);
    window.localStorage.removeItem('authToken');
    // For HashRouter, manually setting the hash forces a navigation to the root.
    // This ensures the user lands on the homepage after logout, improving UX.
    window.location.hash = '#/';
  };

  /**
   * Adds courses to the user's progress list after a successful purchase.
   * In a real app, this might be a separate API call to update user data.
   */
  const addPurchasedCourses = (courseIds: string[]) => {
    if (user) {
      const newCourses = courseIds
        .filter(id => !user.courseProgress.some(c => c.courseId === id))
        .map(id => ({ courseId: id, progress: 0 }));

      if (newCourses.length > 0) {
        const updatedUser = {
          ...user,
          courseProgress: [...user.courseProgress, ...newCourses],
        };
        setUser(updatedUser);
        // In a real app, we would also persist this change to the database via an API call.
      }
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    addPurchasedCourses,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

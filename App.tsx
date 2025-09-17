import React, { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ShowsPage from './pages/ShowsPage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import WorkshopDetailPage from './pages/WorkshopDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ErrorBoundary from './components/common/ErrorBoundary';
import PortfolioPage from './pages/PortfolioPage';
import PortfolioYearPage from './pages/PortfolioYearPage';
import BookWorkshopPage from './pages/BookWorkshopPage';

/**
 * The root component of the application.
 * It wraps all pages with necessary context providers and sets up routing.
 */
const App: React.FC = () => {
  // This effect runs once on initial application load.
  // It ensures that the user always starts on the homepage,
  // regardless of any deep link in the URL hash.
  useEffect(() => {
    if (window.location.hash && window.location.hash !== '#/') {
      window.location.hash = '#/';
    }
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <HashRouter>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="shows" element={<ShowsPage />} />
                <Route path="portfolio" element={<PortfolioPage />} />
                <Route path="portfolio/:year" element={<PortfolioYearPage />} />
                <Route path="shop" element={<ShopPage />} />
                <Route path="shop/:productId" element={<ProductDetailPage />} />
                <Route path="courses" element={<CoursesPage />} />
                <Route path="courses/:courseId" element={<CourseDetailPage />} />
                <Route path="workshops/:workshopId" element={<WorkshopDetailPage />} />
                <Route path="book-workshop" element={<BookWorkshopPage />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="dashboard" element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                } />
                <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </ErrorBoundary>
        </HashRouter>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
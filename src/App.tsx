/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useRoutes } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { SplashScreen } from './components/SplashScreen';
import { PageTransition } from './components/PageTransition';

import { DiscoverPage } from './pages/DiscoverPage';
import { MerchantDetailPage } from './pages/MerchantDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PickupVoucherPage } from './pages/PickupVoucherPage';
import { ProfilePage } from './pages/ProfilePage';
import { SearchPage } from './pages/SearchPage';
import { AboutPage } from './pages/AboutPage';
import { LegalPage } from './pages/LegalPage';
import { FavoritesPage } from './pages/FavoritesPage';

import { AuthProvider } from './AuthContext';
import { LoginPage } from './pages/LoginPage';

const AnimatedRoutes = () => {
  const location = useLocation();
  const element = useRoutes([
    { path: "/", element: <PageTransition><DiscoverPage /></PageTransition> },
    { path: "/search", element: <PageTransition><SearchPage /></PageTransition> },
    { path: "/merchant/:merchantId", element: <PageTransition><MerchantDetailPage /></PageTransition> },
    { path: "/checkout/:mealId", element: <PageTransition><CheckoutPage /></PageTransition> },
    { path: "/pickup/:orderId", element: <PageTransition><PickupVoucherPage /></PageTransition> },
    { path: "/profile", element: <PageTransition><ProfilePage /></PageTransition> },
    { path: "/favorites", element: <PageTransition><FavoritesPage /></PageTransition> },
    { path: "/about", element: <PageTransition><AboutPage /></PageTransition> },
    { path: "/legal", element: <PageTransition><LegalPage /></PageTransition> },
    { path: "/login", element: <PageTransition><LoginPage /></PageTransition> },
    { path: "*", element: <Navigate to="/" replace /> },
  ]);

  if (!element) return null;

  return (
    <AnimatePresence mode="wait">
      {React.cloneElement(element, { key: location.pathname })}
    </AnimatePresence>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    return !sessionStorage.getItem('splash_shown');
  });

  const handleSplashFinish = () => {
    setShowSplash(false);
    sessionStorage.setItem('splash_shown', 'true');
  };

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-surface relative overflow-x-hidden">
          <AnimatePresence>
            {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
          </AnimatePresence>
          
          {!showSplash && (
            <div className="flex flex-col min-h-screen">
              <AnimatedRoutes />
            </div>
          )}
          <Toaster position="top-center" />
        </div>
      </Router>
    </AuthProvider>
  );
}


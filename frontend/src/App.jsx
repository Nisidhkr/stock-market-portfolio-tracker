import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './pages/Auth/LoginPage.jsx';
import RegisterPage from './pages/Auth/RegisterPage.jsx';
import DashboardPage from './pages/Dashboard/DashboardPage.jsx';
import StocksPage from './pages/Dashboard/StocksPage.jsx';
import PortfolioPage from './pages/Portfolio/PortfolioPage.jsx';
import TransactionsPage from './pages/Transactions/TransactionsPage.jsx';
import WatchlistPage from './pages/Watchlist/WatchlistPage.jsx';
import AlertsPage from './pages/Dashboard/AlertsPage.jsx';
import ProfilePage from './pages/Profile/ProfilePage.jsx';

import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import AppLayout from './components/common/AppLayout.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout>
              <DashboardPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/stocks"
        element={
          <ProtectedRoute>
            <AppLayout>
              <StocksPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/portfolio"
        element={
          <ProtectedRoute>
            <AppLayout>
              <PortfolioPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/transactions"
        element={
          <ProtectedRoute>
            <AppLayout>
              <TransactionsPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/watchlists"
        element={
          <ProtectedRoute>
            <AppLayout>
              <WatchlistPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/alerts"
        element={
          <ProtectedRoute>
            <AppLayout>
              <AlertsPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ProfilePage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
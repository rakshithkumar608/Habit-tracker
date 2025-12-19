import React, { useEffect, useState } from 'react'
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import NotificationProvider from '../notifications/NotificationContext';
import { AuthProvider } from "../auth/AuthContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from '../auth/Login';
import Register from '../auth/Register';
import ProtectedRoutes from './ProtectedRoutes';
import PageLayout from '../layout/PageLayout';
import DashboardHome from '../dashboard/DashboardHome';
import MonthView from '../habits/MonthView';
import AnalyticsPage from '../analytics/AnalyticsPage';
import ProfilePage from '../profile/ProfilePage';


//Firebase configuration

const firebaseConfig = {
  apiKey: "AIzaSyBA3q-jm1ta3tu7j3bRgPc3KEodWy5uzmI",
  authDomain: "auth-firebase-65c1e.firebaseapp.com",
  projectId: "auth-firebase-65c1e",
  storageBucket: "auth-firebase-65c1e.firebasestorage.app",
  messagingSenderId: "1044314050504",
  appId: "1:1044314050504:web:51e9ec6c09cb2686b1bafd",
  measurementId: "G-LLWSSSN5EF",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-lighter">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <AuthProvider value={{ user }}>
      <NotificationProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/"
              element={
                <ProtectedRoutes>
                  <PageLayout>
                    <DashboardHome />
                  </PageLayout>
                </ProtectedRoutes>
              }
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoutes>
                  <PageLayout>
                    <DashboardHome />
                  </PageLayout>
                </ProtectedRoutes>
              }
            />

            <Route
              path="/dashboard/2026/:month"
              element={
                <ProtectedRoutes>
                  <PageLayout>
                    <MonthView />
                  </PageLayout>
                </ProtectedRoutes>
              }
            />

            <Route
              path="/analytics"
              element={
                <ProtectedRoutes>
                  <PageLayout>
                    <AnalyticsPage />
                  </PageLayout>
                </ProtectedRoutes>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoutes>
                  <PageLayout>
                    <ProfilePage />
                  </PageLayout>
                </ProtectedRoutes>
              }
            />
          </Routes>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App
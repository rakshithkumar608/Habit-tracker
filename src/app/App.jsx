/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

import NotificationProvider from "../notifications/NotificationContext";
import { AuthProvider } from "../auth/AuthContext";

import Login from "../auth/Login";
import Register from "../auth/Register";
import ProtectedRoutes from "./ProtectedRoutes";
import PageLayout from "../layout/PageLayout";
import DashboardHome from "../dashboard/DashboardHome";
import MonthView from "../habits/MonthView";
import AnalyticsPage from "../analytics/AnalyticsPage";
import ProfilePage from "../profile/ProfilePage";
import NotificationSettings from "../notifications/NotificationSettings";

/* ---------------- FIREBASE CONFIG ---------------- */

const firebaseConfig = {
  apiKey: "AIzaSyBA3q-jm1ta3tu7j3bRgPc3KEodWy5uzmI",
  authDomain: "auth-firebase-65c1e.firebaseapp.com",
  projectId: "auth-firebase-65c1e",
  storageBucket: "auth-firebase-65c1e.appspot.com",
  messagingSenderId: "1044314050504",
  appId: "1:1044314050504:web:51e9ec6c09cb2686b1bafd",
  measurementId: "G-LLWSSSN5EF",
};

/* ---------------- FIREBASE INIT (ONCE) ---------------- */

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

/* ✅ EXPORT THESE FOR SERVICES */
export { app, auth, db };

/* ---------------- APP ---------------- */

const App = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <Routes>
            <Route path="/settings" element={<NotificationSettings />}/>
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
};

export default App;


import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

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

const App = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/settings" element={<NotificationSettings />} />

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

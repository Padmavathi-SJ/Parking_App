import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './utils/ProtectesRoute';
import PublicRoute from './utils/PublicRoute';
import Layout from './utils/Layout';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import VehicleDetails from './Pages/VehicleDetails';
import AddEmployee from './Pages/AddEmployee';
import ExportData from './Pages/ExportData';
import AddAdmin from './Pages/AddAdmin';
import SetAmount from './Pages/SetAmount';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            
            {/* Protected Routes with Layout */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Dashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/vehicle-details"
              element={
                <ProtectedRoute>
                  <Layout>
                    <VehicleDetails />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/add-employee"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddEmployee />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/export-data"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ExportData />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/add-admin"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddAdmin />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/set-amount"
              element={
                <ProtectedRoute>
                  <Layout>
                    <SetAmount />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            {/* Redirects */}
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />
            
            <Route
              path="*"
              element={<Navigate to="/dashboard" replace />}
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
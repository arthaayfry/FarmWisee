import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';


/* Pages */
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Recommendation from './pages/Recommendation';
import RecommendationDetails from './pages/RecommendationDetails';



function App() {

    return (

        <Router>

            <ErrorBoundary>

                <AuthProvider>

                    <Routes>


                        {/* Public Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />


                        {/* Protected Routes */}
                        <Route element={<ProtectedRoute />}>


                            <Route
                                path="/dashboard"
                                element={<Dashboard />}
                            />


                            <Route
                                path="/recommendation"
                                element={<Recommendation />}
                            />


                            <Route
                                path="/recommendation/:id"
                                element={<RecommendationDetails />}
                            />


                        </Route>


                        {/* Default Route */}
                        <Route
                            path="/"
                            element={<Navigate to="/dashboard" replace />}
                        />


                        {/* Catch All */}
                        <Route
                            path="*"
                            element={<Navigate to="/dashboard" replace />}
                        />


                    </Routes>

                </AuthProvider>

            </ErrorBoundary>

        </Router>

    );
}


export default App;

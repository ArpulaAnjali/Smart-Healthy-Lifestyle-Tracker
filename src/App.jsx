import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HealthProvider, useHealth } from './context/HealthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Dashboard from './pages/Dashboard';
import WaterTracker from './pages/WaterTracker';
import MealTracker from './pages/MealTracker';
import ExerciseTracker from './pages/ExerciseTracker';
import SleepTracker from './pages/SleepTracker';
import BMICalculator from './pages/BMICalculator';
import Analytics from './pages/Analytics';
import Login from './pages/Login';

// Protected Route Guard
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useHealth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function AppContent() {
  const { isAuthenticated } = useHealth();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col transition-colors duration-300">
      
      {/* Global Header */}
      {isAuthenticated && <Navbar />}

      {/* Main Layout Area */}
      <div className="flex flex-1 relative">
        
        {/* Navigation Column */}
        {isAuthenticated && <Sidebar />}

        {/* Content Viewport */}
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden pb-20 md:pb-6">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/water" element={<ProtectedRoute><WaterTracker /></ProtectedRoute>} />
              <Route path="/meals" element={<ProtectedRoute><MealTracker /></ProtectedRoute>} />
              <Route path="/exercise" element={<ProtectedRoute><ExerciseTracker /></ProtectedRoute>} />
              <Route path="/sleep" element={<ProtectedRoute><SleepTracker /></ProtectedRoute>} />
              <Route path="/bmi" element={<ProtectedRoute><BMICalculator /></ProtectedRoute>} />
              <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            </Routes>
          </div>
        </main>

      </div>
    </div>
  );
}

function App() {
  return (
    <HealthProvider>
      <Router>
        <AppContent />
      </Router>
    </HealthProvider>
  );
}

export default App;


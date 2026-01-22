import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Features from './pages/Features';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from storage on mount
  useEffect(() => {
    const storedRole = localStorage.getItem('wasteZero_role');
    const storedName = localStorage.getItem('wasteZero_name');
    if (storedRole && storedName) {
      setUser({ role: storedRole, name: storedName });
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (role, name) => {
    localStorage.setItem('wasteZero_role', role);
    localStorage.setItem('wasteZero_name', name);
    setUser({ role, name });
  };

  const handleLogout = () => {
    localStorage.removeItem('wasteZero_role');
    localStorage.removeItem('wasteZero_name');
    setUser(null);
  };

  if (isLoading) return null; // Or a spinner

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar user={user} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/features" element={<Features />} />

            {/* Pass onLogin to Auth so it can update App state */}
            <Route
              path="/auth"
              element={!user ? <Auth onLogin={handleLogin} /> : <Navigate to="/dashboard" replace />}
            />

            {/* Protected Route: Dashboard */}
            <Route
              path="/dashboard"
              element={user ? <Dashboard user={user} /> : <Navigate to="/auth" replace />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

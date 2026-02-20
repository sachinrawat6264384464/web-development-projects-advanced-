import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardPage from './pages/Dashboard';
import MembershipsPage from './pages/Memberships';
import AppointmentsPage from './pages/Appointments';
import PaymentsPage from './pages/Payments';
import AnalyticsPage from './pages/Analytics';
import UserDashboard from './pages/UserDashboard';
import LoginPage from './pages/Login';

const App = () => {
  // Universal user state (can be null for public view)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData.user);
    localStorage.setItem('token', userData.token);
    localStorage.setItem('user', JSON.stringify(userData.user));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Theme state
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <BrowserRouter>
      <div className="layout">
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<UserDashboard />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

          {/* Admin Routes (Protected) */}
          {user ? (
            <Route path="/*" element={
              <>
                <Sidebar user={user} onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />
                <main className="main-content">
                  <Routes>
                    <Route path="/admin" element={<DashboardPage />} />
                    <Route path="/memberships" element={<MembershipsPage user={user} />} />
                    <Route path="/appointments" element={<AppointmentsPage user={user} />} />
                    <Route path="/payments" element={<PaymentsPage user={user} />} />
                    <Route path="/analytics" element={<AnalyticsPage />} />
                  </Routes>
                </main>
              </>
            } />
          ) : (
            <Route path="/admin/*" element={<Navigate to="/login" />} />
          )}

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;

import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './contexts/AuthContext'
import { useAuth } from './hooks/useAuth'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import DeveloperPage from './pages/DeveloperPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

// App content component
function AppContent() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation()

  const hideHeader = location.pathname === '/dashboard' && isAuthenticated && user?.role === 'developer'

  useEffect(() => {
    setIsNavOpen(false)
  }, [location.pathname])

  return (
    <div className="app-shell">
      {!hideHeader && (
        <header className="app-header">
          <div className="brand">
            <span className="brand-mark">BT</span>
            <Link to="/">BugTracker</Link>
          </div>
          <button
            type="button"
            className="nav-toggle"
            aria-label={isNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isNavOpen}
            onClick={() => setIsNavOpen((open) => !open)}
          >
            {isNavOpen ? 'X' : 'Menu'}
          </button>
          <nav className={`top-nav ${isNavOpen ? 'nav-open' : ''}`}>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/profile">Profile</Link>
                <button
                  onClick={logout}
                  className="logout-btn"
                  type="button"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup">Sign up</Link>
              </>
            )}
          </nav>
        </header>
      )}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            {user?.role === 'developer' ? <DeveloperPage /> : <DashboardPage />}
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App

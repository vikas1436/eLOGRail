
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  Train,
  LockKeyhole,
  User,
  LogOut,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import SetUp from "./pages/SetUp";
import Masters from "./pages/Masters";

import "./App.css";

// LOGIN PAGE
function LoginPage({ onLogin }) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      userId.trim() === "admin" &&
      password === "admin123"
    ) {
      onLogin();
    } else {
      setError("Invalid User ID or Password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <Train size={30} />
        </div>

        <h1>eLOGRail</h1>

        <p className="login-subtitle">
          Enterprise Management System
        </p>

        <div className="login-divider"></div>

        <h2>Welcome Back</h2>

        <p className="login-description">
          Sign in to access your workspace
        </p>

        <form onSubmit={handleSubmit}>

          <label>User ID</label>

          <div className="login-input-wrapper">
            <User size={18} />

            <input
              type="text"
              placeholder="Enter User ID"
              value={userId}
              onChange={(e) => {
                setUserId(e.target.value);
                setError("");
              }}
              required
            />
          </div>

          <label>Password</label>

          <div className="login-input-wrapper">
            <LockKeyhole size={18} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <button type="submit" className="login-submit">
            <LockKeyhole size={17} />
            Login
          </button>

        </form>

        <div className="login-security">
          <ShieldCheck size={17} />
          <span>Secure ERP Workspace</span>
        </div>

        <div className="demo-credentials">
          <strong>Demo Login Credentials</strong>
          <span>User ID: admin</span>
          <span>Password: admin123</span>
        </div>

      </div>

      <div className="login-footer">
        © 2026 eLOGRail. All rights reserved.
      </div>
    </div>
  );
}

// DASHBOARD
function AppLayout({ onLogout }) {
  return (
    <div className="app-shell">

      <Sidebar key="sidebar-on-load" />

      <main className="main-area">

        <header className="topbar">

          <div className="topbar-left">
            <h2>eLOGRail ERP</h2>
            <span>Enterprise Management System</span>
          </div>

          <div className="topbar-right">

            {/* <div className="system-status">
              <span className="status-dot"></span>
              System Online
            </div> */}

            <div className="user-profile">
              <div className="user-avatar">A</div>

              <div className="user-info">
                <strong>Administrator</strong>
                <span>System User</span>
              </div>
            </div>

            <button
              className="logout-button"
              onClick={onLogout}
              title="Logout"
            >
              <LogOut size={17} />
              <span>Logout</span>
            </button>

          </div>

        </header>

        <div className="page-content">
          <Routes>

            <Route
              path="/"
              element={<Navigate to="/setup" replace />}
            />

            <Route
              path="/setup"
              element={<SetUp />}
            />

            <Route
              path="/setup/:slug"
              element={<SetUp />}
            />

            <Route
              path="/masters"
              element={<Masters />}
            />

            <Route
              path="/masters/:slug"
              element={<Masters />}
            />

            <Route
              path="*"
              element={<Navigate to="/setup" replace />}
            />

          </Routes>
        </div>

      </main>
    </div>
  );
}

// MAIN APPLICATION
function AppContent() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("elograil_logged_in") === "true"
  );

  const handleLogin = () => {
    localStorage.setItem("elograil_logged_in", "true");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("elograil_logged_in");
    setIsLoggedIn(false);
  };

  return (
    <>
      {isLoggedIn ? (
        <AppLayout onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

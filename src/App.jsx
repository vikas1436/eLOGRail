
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

// =========================================
// DEFAULT LOGIN CREDENTIALS
// =========================================

const DEFAULT_LOGIN_CREDENTIALS = {
  userId: "admin",
  userName: "Administrator",
  password: "admin123",
};

function getLoginCredentials() {
  const saved = localStorage.getItem("elograil_login_credentials");

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem("elograil_login_credentials");
    }
  }

  localStorage.setItem(
    "elograil_login_credentials",
    JSON.stringify(DEFAULT_LOGIN_CREDENTIALS)
  );

  return DEFAULT_LOGIN_CREDENTIALS;
}

// =========================================
// LOGIN PAGE
// =========================================

function LoginPage({ onLogin }) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const credentials = getLoginCredentials();

    if (
      userId.trim().toLowerCase() ===
        credentials.userId.trim().toLowerCase() &&
      password === credentials.password
    ) {
      onLogin({
        userId: credentials.userId,
        userName: credentials.userName,
      });
    } else {
      setError("Invalid User ID or Password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
          <Train size={30} />
        </div>

        <h1 className="text-center text-3xl font-bold tracking-tight text-slate-800">
          eLOGRail
        </h1>

        <p className="mt-1 text-center text-sm text-slate-500">
          Enterprise Management System
        </p>

        <div className="my-6 border-t border-slate-200" />

        <h2 className="text-center text-xl font-semibold text-slate-800">
          Welcome Back
        </h2>

        <p className="mt-1 text-center text-sm text-slate-500">
          Sign in to access your workspace
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">

          {/* USER ID */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              User ID
            </label>

            <div className="flex h-11 items-center gap-3 rounded-lg border border-slate-300 px-3 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
              <User size={18} className="shrink-0 text-slate-400" />

              <input
                type="text"
                placeholder="Enter User ID"
                value={userId}
                onChange={(e) => {
                  setUserId(e.target.value);
                  setError("");
                }}
                required
                className="h-full w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>

            <div className="flex h-11 items-center gap-3 rounded-lg border border-slate-300 px-3 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
              <LockKeyhole size={18} className="shrink-0 text-slate-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                required
                className="h-full w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
                className="text-slate-400 transition hover:text-blue-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:bg-blue-700 active:scale-[0.99]"
          >
            <LockKeyhole size={17} />
            Login
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-emerald-700">
          <ShieldCheck size={17} />
          <span>Secure ERP Workspace</span>
        </div>

        <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-3 text-center text-xs text-slate-600">
          <strong className="mb-2 block text-blue-800">
            Demo Login Credentials
          </strong>
          <span className="block">User ID: admin</span>
          <span className="mt-1 block">Password: admin123</span>
        </div>
      </div>

      <div className="fixed bottom-3 left-0 right-0 text-center text-xs text-slate-500">
        © 2026 eLOGRail. All rights reserved.
      </div>
    </div>
  );
}

// =========================================
// APPLICATION LAYOUT
// =========================================

function AppLayout({ onLogout, currentUser }) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50">

      {/* TOP HEADER */}
      <header className="relative z-30 flex min-h-[62px] shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 shadow-sm sm:px-5">

        {/* BRAND */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Train size={23} />
          </div>

          <div className="leading-tight">
            <h2 className="text-lg font-bold tracking-tight text-slate-800">
              eLOGRail
            </h2>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Enterprise ERP
            </span>
          </div>
        </div>

        {/* ALL BUTTON + GLOBAL SEARCH */}
        <div className="flex min-w-0 flex-1 justify-center">
          <Sidebar />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">

          <div className="hidden items-center gap-2 sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              {(currentUser?.userName || "A").charAt(0).toUpperCase()}
            </div>

            <div className="hidden leading-tight md:block">
              <strong className="block text-xs font-semibold text-slate-700">
                {currentUser?.userName || "Administrator"}
              </strong>
              <span className="text-[10px] text-slate-500">
                {currentUser?.userId || "admin"}
              </span>
            </div>
          </div>

          <div className="hidden h-8 border-l border-slate-200 sm:block" />

          <button
            onClick={onLogout}
            title="Logout"
            className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:px-3"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="min-h-0 flex-1 overflow-hidden">
        <div className="h-full overflow-x-hidden overflow-y-auto px-3 sm:px-5">
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/setup" replace />}
            />

            <Route path="/setup" element={<SetUp />} />
            <Route path="/setup/:slug" element={<SetUp />} />

            <Route path="/masters" element={<Masters />} />
            <Route path="/masters/:slug" element={<Masters />} />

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

// =========================================
// AUTHENTICATION
// =========================================

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("elograil_logged_in") === "true"
  );

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("elograil_auth_user") || "null"
      );
    } catch {
      return null;
    }
  });

  const handleLogin = (user) => {
    localStorage.setItem("elograil_logged_in", "true");

    localStorage.setItem(
      "elograil_auth_user",
      JSON.stringify(user)
    );

    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("elograil_logged_in");
    localStorage.removeItem("elograil_auth_user");

    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  return isLoggedIn ? (
    <AppLayout
      onLogout={handleLogout}
      currentUser={currentUser}
    />
  ) : (
    <LoginPage onLogin={handleLogin} />
  );
}

// =========================================
// ROOT APP
// =========================================

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

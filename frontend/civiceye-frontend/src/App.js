import React, { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import IssueForm from "./components/Issueform";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [isLogin, setIsLogin] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="app-shell">
      {!isLoggedIn ? (
        <main className="auth-layout">
          <section className="auth-brand">
            <p className="eyebrow">CivicEye</p>
            <h1>Report Smarter. Resolve Faster.</h1>
            <p>
              A modern grievance tracker for communities. Raise issues, attach evidence,
              and monitor progress from one place.
            </p>
          </section>
          <section className="auth-panel">
            {isLogin ? (
              <Login setIsLoggedIn={setIsLoggedIn} setIsLogin={setIsLogin} />
            ) : (
              <Signup setIsLogin={setIsLogin} />
            )}
          </section>
        </main>
      ) : (
        <main className="dashboard-layout">
          <header className="topbar">
            <div>
              <p className="eyebrow">CivicEye</p>
              <h2>Dashboard</h2>
            </div>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </header>
          <IssueForm />
          <Dashboard />
        </main>
      )}
    </div>
  );
}

export default App;

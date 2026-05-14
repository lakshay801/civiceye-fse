import React, { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import IssueForm from "./components/Issueform";
import AdminPortal from "./components/AdminPortal";
import "./App.css";

const introStats = [
  { value: "2,134", label: "issues resolved this week" },
  { value: "18 hrs", label: "average response time" },
  { value: "96%", label: "reports routed correctly" }
];

const projectSteps = [
  {
    step: "01",
    title: "Submit",
    copy: "Add the issue, location details, and a helpful photo."
  },
  {
    step: "02",
    title: "Record",
    copy: "CivicEye keeps every complaint organized for review."
  },
  {
    step: "03",
    title: "Review",
    copy: "The dashboard shows reported concerns at a glance."
  }
];

const serviceCategories = [
  { icon: "SL", label: "Street lights" },
  { icon: "RD", label: "Road damage" },
  { icon: "WC", label: "Waste collection" },
  { icon: "DR", label: "Drainage" },
  { icon: "WL", label: "Water logging" },
  { icon: "PH", label: "Public hazards" }
];

const citizenGuidelines = [
  "Use a clear title so reviewers understand the issue quickly.",
  "Mention the nearest landmark or exact location.",
  "Attach a photo when it helps explain the complaint."
];

const getStoredUser = () => {
  try {
    const rawUser = localStorage.getItem("user");
    return rawUser ? JSON.parse(rawUser) : null;
  } catch (error) {
    return null;
  }
};

function App() {
  const [authUser, setAuthUser] = useState(getStoredUser);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [isLogin, setIsLogin] = useState(true);
  const [currentView, setCurrentView] = useState("intro");

  const handleAuthSuccess = (user) => {
    setAuthUser(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthUser(null);
    setIsLoggedIn(false);
    setCurrentView("intro");
  };

  const openLogin = () => {
    setIsLogin(true);
    setCurrentView("app");
  };

  const openSignup = () => {
    setIsLogin(false);
    setCurrentView("app");
  };

  const isAdmin = authUser?.role === "ADMIN";

  return (
    <div className="app-shell">
      {currentView === "intro" ? (
        <>
          <header className="site-header" id="top">
            <a className="brand-mark" href="#top" aria-label="CivicEye home">
              <span>CE</span>
              <strong>CivicEye</strong>
            </a>

            <nav className="site-nav" aria-label="Intro navigation">
              <a href="#workflow">Process</a>
              <a href="#services">Services</a>
              <a href="#guidelines">Tips</a>
            </nav>

            <div className="header-actions">
              <button className="link-btn" onClick={openLogin}>
                Login
              </button>
              <button className="btn btn-primary" onClick={openSignup}>
                Sign Up
              </button>
            </div>
          </header>

          <main className="intro-layout">
            <section className="hero-section">
              <div className="hero-glow hero-glow-one" />
              <div className="hero-glow hero-glow-two" />
              <div className="hero-copy">
                <p className="eyebrow">Municipal Services Portal</p>
                <h1>Report local civic issues without the noise.</h1>
                <p>
                  CivicEye gives citizens a calmer way to register public complaints
                  and gives reviewers one tidy place to see what needs attention.
                </p>

                <div className="live-stats-strip" aria-label="Live CivicEye performance stats">
                  {introStats.map((stat) => (
                    <div className="live-stat" key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>

                <div className="intro-actions">
                  <button className="btn btn-primary btn-large btn-hero" onClick={openLogin}>
                    Report Issue
                  </button>
                  <button className="btn btn-secondary btn-large" onClick={openSignup}>
                    Create Citizen Account
                  </button>
                </div>
              </div>

              <div className="hero-panel" aria-label="Complaint preview">
                <div className="map-card">
                  <span className="map-pin map-pin-primary" />
                  <span className="map-pin map-pin-secondary" />
                  <span className="map-pin map-pin-tertiary" />
                  <span className="map-line map-line-one" />
                  <span className="map-line map-line-two" />
                  <span className="map-line map-line-three" />
                </div>
                <div className="report-preview">
                  <span className="status-pill">New report</span>
                  <h2>Street light not working</h2>
                  <p>Market Road, Ward 12 | Routed to electrical maintenance</p>
                  <div className="preview-meta">
                    <span>Infrastructure</span>
                    <span>Photo attached</span>
                    <span>Priority: Medium</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="content-section workflow-section" id="workflow">
              <div className="section-heading">
                <p className="eyebrow">How It Works</p>
                <h2>One focused flow from citizen report to review.</h2>
              </div>

              <div className="workflow-grid">
                {projectSteps.map((item) => (
                  <article className="workflow-card" key={item.step}>
                    <span>{item.step}</span>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="split-section" id="services">
              <div className="content-section services-section">
                <div className="section-heading compact-heading">
                  <p className="eyebrow">Civic Areas</p>
                  <h2>Common issues citizens can report.</h2>
                </div>

                <div className="services-grid">
                  {serviceCategories.map((service) => (
                    <button className="service-chip" key={service.label} type="button">
                      <span className="service-icon" aria-hidden="true">
                        {service.icon}
                      </span>
                      {service.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="content-section guidelines-section" id="guidelines">
                <div className="section-heading compact-heading">
                  <p className="eyebrow">Better Reports</p>
                  <h2>Keep each complaint easy to act on.</h2>
                </div>

                <ul className="detail-list">
                  {citizenGuidelines.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </section>
          </main>

          <footer className="site-footer">
            <div className="footer-main">
              <a className="brand-mark footer-brand" href="#top" aria-label="CivicEye home">
                <span>CE</span>
                <strong>
                  CivicEye
                  <small>Municipal Services Portal</small>
                </strong>
              </a>
              <p>
                A clean, simple public issue reporting portal for citizens and
                local service teams.
              </p>
            </div>

            <div className="footer-column">
              <strong>Explore</strong>
              <a href="#workflow">Process</a>
              <a href="#services">Services</a>
              <a href="#guidelines">Tips</a>
            </div>

            <div className="footer-column">
              <strong>Support</strong>
              <span>Online complaint intake</span>
              <span>Ward-level issue records</span>
              <span>Citizen reporting access</span>
            </div>

            <div className="footer-bottom">
              <span>Built for transparent municipal service delivery.</span>
              <span>&copy; 2026 CivicEye</span>
            </div>
          </footer>
        </>
      ) : !isLoggedIn ? (
        <main className="auth-layout">
          <section className="auth-brand">
            <p className="eyebrow">CivicEye Access</p>
            <h1>{isLogin ? "Welcome back." : "Start reporting in minutes."}</h1>
            <p>
              Sign in to raise civic issues, attach evidence, and keep community
              reports in one uncluttered workspace.
            </p>
          </section>
          <section className="auth-panel">
            {isLogin ? (
              <Login
                onLoginSuccess={handleAuthSuccess}
                setIsLogin={setIsLogin}
              />
            ) : (
              <Signup setIsLogin={setIsLogin} />
            )}
          </section>
        </main>
      ) : (
        <main className="dashboard-layout">
          <header className="topbar">
            <div>
              <p className="eyebrow">{isAdmin ? "Admin Console" : "CivicEye"}</p>
              <h2>{isAdmin ? "Review users and reported issues" : "Complaint Dashboard"}</h2>
              <p className="topbar-copy">
                Signed in as {authUser?.name || "User"} ({authUser?.role || "USER"})
              </p>
            </div>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </header>
          {isAdmin ? (
            <AdminPortal />
          ) : (
            <div className="dashboard-grid">
              <IssueForm />
              <Dashboard />
            </div>
          )}
        </main>
      )}
    </div>
  );
}

export default App;

// src/pages/Dashboard.jsx
// Protected dashboard page — shows crisis feed and directive management

import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import Navbar from "../components/Navbar";
import CrisisFeed from "../components/CrisisFeed";
import DirectiveForm from "../components/DirectiveForm";
import DirectiveList from "../components/DirectiveList";

const Dashboard = () => {
  const { user } = useAuth();

  // This counter is incremented whenever a new directive is added,
  // triggering DirectiveList to re-fetch.
  const [refreshKey, setRefreshKey] = useState(0);

  const handleDirectiveAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-content">
        {/* Welcome section */}
        <div className="welcome-section" id="welcome-section">
          <h2>Welcome, Delegate</h2>
          <p className="welcome-email">{user.email}</p>
          <p className="welcome-hint">
            Monitor live crisis updates and manage your directives below.
          </p>
        </div>

        {/* Two-column layout: Crises on the left, Directives on the right */}
        <div className="dashboard-grid">
          {/* Crisis Feed */}
          <section className="dashboard-section" id="crisis-section">
            <div className="section-header">
              <span className="section-icon">🚨</span>
              <h3>Live Crisis Feed</h3>
            </div>
            <CrisisFeed />
          </section>

          {/* Directives */}
          <section className="dashboard-section" id="directives-section">
            <div className="section-header">
              <span className="section-icon">📝</span>
              <h3>Your Directives</h3>
            </div>
            <DirectiveForm onDirectiveAdded={handleDirectiveAdded} />
            <DirectiveList userId={user.uid} refreshKey={refreshKey} onDelete={handleDirectiveAdded} />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

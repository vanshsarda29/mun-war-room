// src/components/DirectiveList.jsx
// Fetches and displays the logged-in user's directives

import { useState, useEffect } from "react";
import { getUserDirectives } from "../services/directiveService";
import DirectiveCard from "./DirectiveCard";

const DirectiveList = ({ userId, refreshKey, onDelete }) => {
  const [directives, setDirectives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDirectives = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getUserDirectives(userId);
        setDirectives(data);
      } catch (err) {
        console.error("Error fetching directives:", err);
        setError("Failed to load directives.");
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchDirectives();
    }
  }, [userId, refreshKey]);

  if (loading) {
    return (
      <div className="loading-state" id="directives-loading">
        <div className="spinner"></div>
        <p>Loading your directives...</p>
      </div>
    );
  }

  if (error) {
    return <p className="error-message" id="directives-error">{error}</p>;
  }

  if (directives.length === 0) {
    return (
      <div className="empty-state" id="directives-empty">
        <p>No directives issued yet. Draft your first move above.</p>
      </div>
    );
  }

  return (
    <div className="directive-list" id="directive-list">
      {directives.map((directive) => (
        <DirectiveCard
          key={directive.id}
          directive={directive}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default DirectiveList;

// src/components/CrisisFeed.jsx
// Fetches and displays live crisis updates from Firestore

import { useState, useEffect } from "react";
import { getAllCrises } from "../services/crisisService";
import CrisisCard from "./CrisisCard";

const CrisisFeed = () => {
  const [crises, setCrises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCrises = async () => {
      try {
        const data = await getAllCrises();
        setCrises(data);
      } catch (err) {
        console.error("Error fetching crises:", err);
        setError("Failed to load crisis updates.");
      } finally {
        setLoading(false);
      }
    };

    fetchCrises();
  }, []);

  if (loading) {
    return (
      <div className="loading-state" id="crisis-loading">
        <div className="spinner"></div>
        <p>Loading crisis updates...</p>
      </div>
    );
  }

  if (error) {
    return <p className="error-message" id="crisis-error">{error}</p>;
  }

  if (crises.length === 0) {
    return (
      <div className="empty-state" id="crisis-empty">
        <p>No crisis updates yet. Situation is stable... for now.</p>
      </div>
    );
  }

  return (
    <div className="crisis-feed" id="crisis-feed">
      {crises.map((crisis) => (
        <CrisisCard key={crisis.id} crisis={crisis} />
      ))}
    </div>
  );
};

export default CrisisFeed;

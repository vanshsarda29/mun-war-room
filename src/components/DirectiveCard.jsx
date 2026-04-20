// src/components/DirectiveCard.jsx
// Displays a single directive with details and a delete button

import { useState } from "react";
import { deleteDirective } from "../services/directiveService";

const DirectiveCard = ({ directive, onDelete }) => {
  const { id, title, description, category, createdAt } = directive;
  const [deleting, setDeleting] = useState(false);

  // Format the timestamp for display
  const formatDate = (timestamp) => {
    if (!timestamp) return "Just now";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString();
  };

  const handleDelete = async () => {
    if (!window.confirm("Revoke this directive?")) return;

    setDeleting(true);
    try {
      await deleteDirective(id);
      // Notify parent to refresh the list
      if (onDelete) {
        onDelete();
      }
    } catch (err) {
      console.error("Error deleting directive:", err);
      alert("Failed to delete directive.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className={`directive-card category-${category?.toLowerCase()}`}>
      <div className="directive-card-header">
        <h4 className="directive-title">{title}</h4>
        <span className={`badge badge-category badge-${category?.toLowerCase()}`}>
          {category}
        </span>
      </div>
      <p className="directive-description">{description}</p>
      <div className="directive-card-footer">
        <span className="directive-time">{formatDate(createdAt)}</span>
        <button
          className="btn btn-delete"
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? "Revoking..." : "Revoke"}
        </button>
      </div>
    </div>
  );
};

export default DirectiveCard;

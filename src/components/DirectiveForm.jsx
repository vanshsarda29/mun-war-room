// src/components/DirectiveForm.jsx
// Form to create a new directive with controlled inputs

import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { addDirective } from "../services/directiveService";

const DirectiveForm = ({ onDirectiveAdded }) => {
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Military");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await addDirective({
        userId: user.uid,
        title,
        description,
        category,
      });

      // Clear form after successful submission
      setTitle("");
      setDescription("");
      setCategory("Military");

      // Notify parent to refresh the directive list
      if (onDirectiveAdded) {
        onDirectiveAdded();
      }
    } catch (err) {
      console.error("Error adding directive:", err);
      setError("Failed to create directive. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="directive-form" id="directive-form">
      <div className="form-group">
        <label htmlFor="directive-title">Title</label>
        <input
          type="text"
          id="directive-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Operation name..."
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="directive-description">Description</label>
        <textarea
          id="directive-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your directive..."
          rows={3}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="directive-category">Category</label>
          <select
            id="directive-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Military">Military</option>
            <option value="Economic">Economic</option>
            <option value="Cyber">Cyber</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          id="directive-submit"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Issue Directive"}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
    </form>
  );
};

export default DirectiveForm;

// src/components/CrisisCard.jsx
// Displays a single crisis update with urgency badge

const CrisisCard = ({ crisis }) => {
  const { title, description, urgency, createdAt } = crisis;

  // Format the timestamp for display
  const formatDate = (timestamp) => {
    if (!timestamp) return "Unknown";
    // Firestore Timestamp has a toDate() method
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className={`crisis-card urgency-${urgency?.toLowerCase()}`}>
      <div className="crisis-card-header">
        <h4 className="crisis-title">{title}</h4>
        <span className={`badge badge-urgency badge-${urgency?.toLowerCase()}`}>
          {urgency}
        </span>
      </div>
      <p className="crisis-description">{description}</p>
      <span className="crisis-time">{formatDate(createdAt)}</span>
    </div>
  );
};

export default CrisisCard;

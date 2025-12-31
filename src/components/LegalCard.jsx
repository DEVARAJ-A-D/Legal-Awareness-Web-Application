import React, { useState } from 'react';

function LegalCard({ item }) {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div className="legal-card">
      <div className="card-header">
        <h3 className="card-title">{item.title}</h3>
        <span className="card-category">{item.category}</span>
      </div>
      
      <p className="card-description">{item.description}</p>
      
      {showDetails && (
        <div className="card-details">
          <p>{item.details}</p>
        </div>
      )}
      
      <button 
        onClick={toggleDetails}
        className="details-button"
        aria-expanded={showDetails}
      >
        {showDetails ? 'Hide Details' : 'Show Details'}
      </button>
      
      <div className="card-keywords">
        <span className="keywords-label">Keywords: </span>
        {item.keywords.map((keyword, index) => (
          <span key={index} className="keyword-tag">
            {keyword}
          </span>
        ))}
      </div>
    </div>
  );
}

export default LegalCard;


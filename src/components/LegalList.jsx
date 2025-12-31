import React from 'react';
import LegalCard from './LegalCard';

function LegalList({ items }) {
  if (items.length === 0) {
    return (
      <div className="no-results">
        <p>No legal information found matching your search.</p>
        <p>Try different keywords or check your spelling.</p>
      </div>
    );
  }

  return (
    <div className="legal-list">
      <div className="results-count">
        Found {items.length} result{items.length !== 1 ? 's' : ''}
      </div>
      {items.map((item) => (
        <LegalCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default LegalList;


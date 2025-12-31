import React from 'react';

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search-input" className="sr-only">
        Search legal information
      </label>
      <input
        id="search-input"
        type="text"
        placeholder="Search by keyword, title, or category..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
        aria-label="Search legal information"
      />
    </div>
  );
}

export default SearchBar;


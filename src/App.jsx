import React, { useState, useMemo } from 'react';
import SearchBar from './components/SearchBar';
import LegalList from './components/LegalList';
import { legalData } from './data/legalData';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter legal data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) {
      return legalData;
    }

    const searchLower = searchTerm.toLowerCase().trim();
    
    return legalData.filter((item) => {
      // Search in title
      const titleMatch = item.title.toLowerCase().includes(searchLower);
      
      // Search in category
      const categoryMatch = item.category.toLowerCase().includes(searchLower);
      
      // Search in description
      const descriptionMatch = item.description.toLowerCase().includes(searchLower);
      
      // Search in keywords
      const keywordMatch = item.keywords.some(keyword => 
        keyword.toLowerCase().includes(searchLower)
      );
      
      // Return true if any field matches
      return titleMatch || categoryMatch || descriptionMatch || keywordMatch;
    });
  }, [searchTerm]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Legal Awareness Web Application</h1>
        <p className="subtitle">Search and discover your legal rights and information</p>
      </header>

      <main className="app-main">
        <SearchBar 
          searchTerm={searchTerm} 
          onSearchChange={handleSearchChange} 
        />
        
        <LegalList items={filteredData} />
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Legal Awareness App. Educational purposes only.</p>
      </footer>
    </div>
  );
}

export default App;


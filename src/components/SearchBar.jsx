import React from 'react';

export default function SearchBar({ value, onChange }) {
  const inputId = 'search-bar-input';

  return (
    <div className="search-bar">
      <label htmlFor={inputId}>Search</label>
      <input
        id={inputId}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Filter by title or team"
        aria-label="Search items"
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}

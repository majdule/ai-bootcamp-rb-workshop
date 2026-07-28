import React from 'react';

export default function ResetFilters({ onReset }) {
  return (
    <button
      type="button"
      className="reset-filters"
      onClick={onReset}
      aria-label="Reset all filters"
    >
      Reset filters
    </button>
  );
}

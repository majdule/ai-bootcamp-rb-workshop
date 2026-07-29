import React from 'react';

export default function ResetButton({ onReset }) {
  return (
    <button
      type="button"
      className="reset-button"
      onClick={onReset}
      aria-label="Reset filters"
    >
      Reset filters
    </button>
  );
}

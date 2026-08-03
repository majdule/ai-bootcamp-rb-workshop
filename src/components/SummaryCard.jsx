import React from 'react';

// Totals are derived from the already-filtered `visible` list passed in by App —
// no filtering happens here.
export default function SummaryCard({ items = [] }) {
  const totalPoints = items.reduce((sum, item) => sum + item.storyPoints, 0);

  return (
    <section className="summary-card" aria-label="Visible totals">
      <div className="summary-card-stat">
        <span className="summary-card-value">{totalPoints}</span>
        <span className="summary-card-label">Story points</span>
      </div>
      <div className="summary-card-stat">
        <span className="summary-card-value">{items.length}</span>
        <span className="summary-card-label">Items</span>
      </div>
    </section>
  );
}

import React from 'react';

export default function StatusBadge({ stage }) {
  const getBadgeClass = (s) => {
    switch (s) {
      case 'Applied':
        return 'stage-badge-Applied';
      case 'Screening':
        return 'stage-badge-Screening';
      case 'Interview':
        return 'stage-badge-Interview';
      case 'Offer':
        return 'stage-badge-Offer';
      case 'Hired':
        return 'stage-badge-Hired';
      case 'Rejected':
        return 'stage-badge-Rejected';
      default:
        return 'bg-secondary text-white';
    }
  };

  return (
    <span className={`status-pill ${getBadgeClass(stage)}`}>
      {stage || 'Applied'}
    </span>
  );
}

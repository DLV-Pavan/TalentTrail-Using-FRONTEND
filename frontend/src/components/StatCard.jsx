import React from 'react';

export default function StatCard({ title, value, icon, badgeText, badgeColor = 'bg-primary' }) {
  return (
    <div className="card custom-card p-3 h-100">
      <div className="d-flex align-items-center justify-content-between mb-2">
        <span className="text-muted small fw-semibold text-uppercase tracking-wider">{title}</span>
        <div className={`p-2 rounded-3 ${badgeColor} text-white`}>
          <i className={`bi ${icon} fs-5`}></i>
        </div>
      </div>
      <div className="d-flex align-items-baseline">
        <h2 className="fw-bold mb-0 text-dark me-2">{value}</h2>
        {badgeText && (
          <span className="badge bg-light text-secondary border small">{badgeText}</span>
        )}
      </div>
    </div>
  );
}

import React from 'react';

export default function Loader({ message = 'Loading corporate data...' }) {
  return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status" style={{ width: '2.5rem', height: '2.5rem' }}>
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted mt-3 fw-medium">{message}</p>
    </div>
  );
}

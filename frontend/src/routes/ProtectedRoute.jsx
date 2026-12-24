import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="container py-5 text-center">
        <div className="card custom-card p-4 mx-auto" style={{ maxWidth: '500px' }}>
          <div className="text-danger mb-3">
            <i className="bi bi-shield-lock-fill display-4"></i>
          </div>
          <h4>Access Restricted</h4>
          <p className="text-muted">
            Your current role (<strong>{user.role.toUpperCase()}</strong>) does not have permission to view this corporate section.
          </p>
          <a href="/jobs" className="btn btn-primary mt-2">
            Back to Open Jobs
          </a>
        </div>
      </div>
    );
  }

  return children;
}


import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { applicationService } from '../../services/applicationService';
import Loader from '../../components/Loader';

export default function MyApplications() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadApplications = async () => {
      setLoading(true);
      setError('');

      try {
        const data = user?.role === 'candidate'
          ? await applicationService.getCandidateApplications(user.id)
          : await applicationService.getAllApplications();
        setApplications(data);
      } catch (err) {
        setError(err.message || 'Unable to load applications.');
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, [user]);

  if (loading) return <Loader message="Loading your applications..." />;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Applications</h2>
          <p className="text-muted mb-0">Track the jobs you have applied for.</p>
        </div>
        <Link to="/jobs" className="btn btn-primary">
          Browse Open Jobs
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && applications.length === 0 ? (
        <div className="card custom-card text-center p-5">
          <i className="bi bi-inbox display-4 text-muted mb-3"></i>
          <h5>No applications found</h5>
          <p className="text-muted">You have not applied for any jobs yet.</p>
          <Link to="/jobs" className="btn btn-primary mt-2">Explore Jobs</Link>
        </div>
      ) : (
        <div className="row g-4">
          {applications.map((application) => (
            <div className="col-12" key={application.id}>
              <div className="card custom-card p-4">
                <div className="d-flex flex-wrap justify-content-between gap-3">
                  <div>
                    <h5 className="fw-bold mb-1">{application.jobTitle}</h5>
                    <p className="text-muted small mb-2">{application.department}</p>
                    <div className="d-flex flex-wrap gap-3 small text-muted">
                      <span><i className="bi bi-calendar3 me-1"></i>Applied: {application.appliedOn || '-'}</span>
                      <span><i className="bi bi-arrow-repeat me-1"></i>Updated: {application.updatedOn || '-'}</span>
                    </div>
                  </div>
                  <div className="text-end">
                    <span className={`status-pill stage-badge-${application.stage}`}>
                      {application.stage}
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-top">
                  <Link
                    to={`/jobs/${application.jobId}`}
                    className="btn btn-outline-primary btn-sm"
                  >
                    View Job <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services/userService';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login, switchRole } = useAuth();
  const navigate = useNavigate();

  const handleManualLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userData = await userService.login(email, password);
      login(userData);
      if (userData.role === 'hr' || userData.role === 'admin') {
        navigate('/hr/dashboard');
      } else if (userData.role === 'interviewer') {
        navigate('/interviewer/interviews');
      } else {
        navigate('/jobs');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (role) => {
    switchRole(role);
    if (role === 'hr' || role === 'admin') {
      navigate('/hr/dashboard');
    } else if (role === 'interviewer') {
      navigate('/interviewer/interviews');
    } else {
      navigate('/jobs');
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card custom-card p-4 shadow">
            <div className="text-center mb-4">
              <span className="brand-badge fs-4 px-3 py-2 mb-2 d-inline-block">TT</span>
              <h3 className="fw-bold mt-2">TalentTrail Login</h3>
              <p className="text-muted small">Access your corporate tech recruitment portal</p>
            </div>

            {error && (
              <div className="alert alert-danger py-2 small" role="alert">
                <i className="bi bi-exclamation-triangle-fill me-1"></i> {error}
              </div>
            )}

            <div className="p-3 bg-light rounded-3 mb-4 border">
              <span className="text-muted small fw-bold d-block mb-2 text-uppercase" style={{ fontSize: '0.7rem' }}>
                1-Click Role Login (Demo Mode):
              </span>
              <div className="row g-2">
                <div className="col-6">
                  <button type="button" onClick={() => handleQuickLogin('hr')} className="btn btn-primary btn-sm w-100 fw-semibold">
                    <i className="bi bi-person-badge me-1"></i> HR Recruiter
                  </button>
                </div>
                <div className="col-6">
                  <button type="button" onClick={() => handleQuickLogin('candidate')} className="btn btn-success btn-sm w-100 fw-semibold">
                    <i className="bi bi-code-slash me-1"></i> Candidate
                  </button>
                </div>
                <div className="col-6">
                  <button type="button" onClick={() => handleQuickLogin('interviewer')} className="btn btn-warning btn-sm w-100 fw-semibold text-dark">
                    <i className="bi bi-journal-check me-1"></i> Tech Lead
                  </button>
                </div>
                <div className="col-6">
                  <button type="button" onClick={() => handleQuickLogin('admin')} className="btn btn-dark btn-sm w-100 fw-semibold">
                    <i className="bi bi-shield-check me-1"></i> VP / Admin
                  </button>
                </div>
              </div>
            </div>

            <div className="position-relative my-3 text-center">
              <hr />
              <span className="position-absolute top-50 start-50 translate-middle bg-white px-2 text-muted small">
                Or sign in with email
              </span>
            </div>

            <form onSubmit={handleManualLogin}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Corporate / Candidate Email</label>
                <div className="input-group">
                  <span className="input-group-text bg-white"><i className="bi bi-envelope"></i></span>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="e.g. hr@talenttrail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-white"><i className="bi bi-lock"></i></span>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold" disabled={loading}>
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>

            <div className="text-center mt-3 small text-muted">
              Don't have an applicant profile? <Link to="/register" className="text-primary fw-semibold">Register here</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

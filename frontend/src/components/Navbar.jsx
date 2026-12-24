import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-2 sticky-top shadow-sm" style={{ backgroundColor: '#182B49' }}>
      <div className="container-fluid px-4">
        <Link className="navbar-brand d-flex align-items-center" to="/jobs">
          <span className="brand-badge me-2">TT</span>
          <div>
            <span className="fw-bold tracking-tight text-white fs-5">TalentTrail</span>
            <small className="d-block text-secondary text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>
              Corporate ATS
            </small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link text-white-50" to="/jobs">
                <i className="bi bi-briefcase me-1"></i> Careers & Openings
              </NavLink>
            </li>

            {user?.role === 'candidate' && (
              <li className="nav-item">
                <NavLink className="nav-link text-white-50" to="/my-applications">
                  <i className="bi bi-file-earmark-person me-1"></i> My Applications
                </NavLink>
              </li>
            )}

            {(user?.role === 'hr' || user?.role === 'admin') && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link text-white-50" to="/hr/dashboard">
                    <i className="bi bi-speedometer2 me-1"></i> HR Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white-50" to="/hr/jobs">
                    <i className="bi bi-gear-wide-connected me-1"></i> Manage Jobs
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white-50" to="/hr/applications">
                    <i className="bi bi-person-lines-fill me-1"></i> Applicant Records
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white-50" to="/hr/applications?stage=Interview">
                    <i className="bi bi-kanban me-1"></i> Hiring Pipeline
                  </NavLink>
                </li>
              </>
            )}

            {(user?.role === 'interviewer' || user?.role === 'admin') && (
              <li className="nav-item">
                <NavLink className="nav-link text-white-50" to="/interviewer/interviews">
                  <i className="bi bi-camera-video me-1"></i> Interviewer Portal
                </NavLink>
              </li>
            )}

          </ul>

          <div className="d-flex align-items-center gap-2">
            <div className="dropdown">
              <button
                className="btn btn-outline-light btn-sm dropdown-toggle rounded-pill px-3 py-1"
                type="button"
                id="roleSwitcherDrop"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{ fontSize: '0.8rem' }}
              >
                <i className="bi bi-arrow-repeat me-1 text-warning"></i> Role:
                <strong className="text-uppercase ms-1 text-info">{user ? user.role : 'Guest'}</strong>
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow" aria-labelledby="roleSwitcherDrop">
                <li><h6 className="dropdown-header">Switch Demo Role (Project Demo)</h6></li>
                <li>
                  <button className="dropdown-item py-2" onClick={() => switchRole('hr')}>
                    <span className="badge bg-primary me-2">HR</span> Recruiter (Sarah Jenkins)
                  </button>
                </li>
                <li>
                  <button className="dropdown-item py-2" onClick={() => switchRole('candidate')}>
                    <span className="badge bg-success me-2">DEV</span> Candidate (Ravi Kumar)
                  </button>
                </li>
                <li>
                  <button className="dropdown-item py-2" onClick={() => switchRole('interviewer')}>
                    <span className="badge bg-warning text-dark me-2">LEAD</span> Interviewer (David Chen)
                  </button>
                </li>
                <li>
                  <button className="dropdown-item py-2" onClick={() => switchRole('admin')}>
                    <span className="badge bg-dark me-2">ADM</span> VP / Admin (Elena Rostova)
                  </button>
                </li>
              </ul>
            </div>

            {user ? (
              <div className="d-flex align-items-center ms-2 text-white">
                <div className="text-end me-2 d-none d-md-block" style={{ lineHeight: '1.2' }}>
                  <div className="fw-semibold small">{user.name}</div>
                  <div className="text-white-50" style={{ fontSize: '0.72rem' }}>{user.title || user.email}</div>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn btn-danger btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                  style={{ width: '32px', height: '32px' }}
                  title="Logout"
                >
                  <i className="bi bi-box-arrow-right"></i>
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm rounded-pill px-3 ms-2">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

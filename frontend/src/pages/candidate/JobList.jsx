import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobService } from '../../services/jobService';
import Loader from '../../components/Loader';

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const data = await jobService.getAllJobs({ status: 'open' });
      setJobs(data);
    } catch (err) {
      console.error('Failed to load jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (job.skills && job.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept = selectedDept === 'All' || job.department === selectedDept;
    const matchesType = selectedType === 'All' || job.type === selectedType;

    return matchesSearch && matchesDept && matchesType;
  });

  const departments = ['All', 'Engineering', 'Infrastructure', 'Quality Assurance', 'Product Design'];
  const jobTypes = ['All', 'Full-time', 'Contract', 'Remote'];

  return (
    <div className="container py-4">
      <div className="hero-banner shadow-sm">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="badge bg-primary text-uppercase px-3 py-1 mb-2 fw-semibold tracking-wide">
              Corporate Careers
            </span>
            <h1 className="fw-bold text-white mb-2">Build The Future of Enterprise Tech</h1>
            <p className="text-white-50 lead mb-0 fs-6">
              Explore open software engineering, Java backend, DevOps, QA, and product design positions.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <span className="fs-5 text-info fw-bold">{filteredJobs.length}</span>
            <span className="text-white-50 ms-2">Open Positions</span>
          </div>
        </div>
      </div>

      <div className="card custom-card p-3 mb-4 shadow-sm">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 bg-light"
                placeholder="Search by job title, skill (Java, Spring Boot, React)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="col-6 col-md-3">
            <select className="form-select bg-light" value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)}>
              {departments.map((d) => (
                <option key={d} value={d}>Dept: {d}</option>
              ))}
            </select>
          </div>

          <div className="col-6 col-md-3">
            <select className="form-select bg-light" value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
              {jobTypes.map((t) => (
                <option key={t} value={t}>Type: {t}</option>
              ))}
            </select>
          </div>

          <div className="col-12 col-md-1 text-md-end">
            <button
              className="btn btn-outline-secondary btn-sm w-100"
              onClick={() => {
                setSearchTerm('');
                setSelectedDept('All');
                setSelectedType('All');
              }}
              title="Reset Filters"
            >
              <i className="bi bi-arrow-counterclockwise"></i>
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <Loader message="Fetching active tech job openings..." />
      ) : filteredJobs.length === 0 ? (
        <div className="card custom-card text-center p-5">
          <i className="bi bi-inbox text-muted display-4 mb-3"></i>
          <h5>No positions matched your search criteria</h5>
          <p className="text-muted small">Try modifying keywords or clearing filter dropdowns.</p>
        </div>
      ) : (
        <div className="row g-4">
          {filteredJobs.map((job) => (
            <div key={job.id} className="col-12 col-lg-6">
              <div className="card custom-card job-card h-100 p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span className="badge bg-light text-primary border fw-semibold">{job.department}</span>
                    <span className="badge bg-success-subtle text-success border border-success-subtle">{job.type}</span>
                  </div>

                  <h4 className="fw-bold text-dark mb-2">{job.title}</h4>

                  <div className="text-muted small mb-3 d-flex flex-wrap gap-3">
                    <span><i className="bi bi-geo-alt text-danger me-1"></i>{job.location}</span>
                    <span><i className="bi bi-briefcase me-1"></i>{job.experience}</span>
                    <span className="text-dark fw-semibold"><i className="bi bi-cash-stack text-success me-1"></i>{job.salary}</span>
                  </div>

                  <p className="text-secondary small mb-3 text-truncate-2" style={{ maxHeight: '42px', overflow: 'hidden' }}>
                    {job.description}
                  </p>

                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {job.skills && job.skills.map((skill, idx) => (
                      <span key={idx} className="badge bg-light text-secondary border small">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>Posted: {job.postedOn}</span>
                  <Link to={`/jobs/${job.id}`} className="btn btn-primary btn-sm px-3 fw-semibold">
                    View Details <i className="bi bi-arrow-right ms-1"></i>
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

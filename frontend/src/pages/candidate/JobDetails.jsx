import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader';

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);
  const [formData, setFormData] = useState({
    candidateName: user?.name || '',
    candidateEmail: user?.email || '',
    candidatePhone: user?.phone || '',
    resumeLink: '',
    portfolioLink: '',
    coverNote: ''
  });

  useEffect(() => {
    loadJobDetails();
  }, [id, user]);

  const loadJobDetails = async () => {
    setLoading(true);
    try {
      const data = await jobService.getJobById(id);
      setJob(data);

      if (user && user.role === 'candidate') {
        const applied = await applicationService.hasApplied(user.id, id);
        setHasApplied(applied);
      } else {
        setHasApplied(false);
      }
    } catch (err) {
      console.error('Error loading job details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (user?.role !== 'candidate') {
      alert('Only candidates can apply for jobs.');
      setShowModal(false);
      return;
    }
    if (!formData.resumeLink) {
      alert('Please provide a valid resume link (Google Drive, Dropbox, or Portfolio).');
      return;
    }

    setSubmitting(true);
    try {
      await applicationService.submitApplication({
        jobId: id,
        candidateId: user ? user.id : 'guest',
        candidateName: formData.candidateName,
        candidateEmail: formData.candidateEmail,
        candidatePhone: formData.candidatePhone,
        resumeLink: formData.resumeLink,
        portfolioLink: formData.portfolioLink,
        coverNote: formData.coverNote,
        jobTitle: job.title,
        department: job.department
      });

      setApplySuccess(true);
      setHasApplied(true);
      setTimeout(() => {
        setShowModal(false);
      }, 1500);
    } catch (err) {
      alert(err.message || 'Application failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader message="Fetching position details..." />;

  if (!job) {
    return (
      <div className="container py-5 text-center">
        <h4>Job Position Not Found</h4>
        <Link to="/jobs" className="btn btn-primary mt-3">Back to Open Jobs</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <Link to="/jobs" className="btn btn-outline-secondary btn-sm mb-4">
            <i className="bi bi-arrow-left me-1"></i> Back to All Careers
          </Link>

          <div className="card custom-card p-4 mb-4 border-start border-4 border-primary shadow-sm">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
              <div>
                <span className="badge bg-primary-subtle text-primary border border-primary-subtle mb-2">
                  {job.department}
                </span>
                <h2 className="fw-bold text-dark mb-1">{job.title}</h2>
              </div>
              <span className="badge bg-success-subtle text-success fs-6 border border-success-subtle">
                {job.status.toUpperCase()}
              </span>
            </div>

            <div className="d-flex flex-wrap gap-4 text-muted small my-3">
              <span><i className="bi bi-geo-alt text-danger me-1"></i> {job.location}</span>
              <span><i className="bi bi-briefcase text-primary me-1"></i> {job.type} ({job.experience})</span>
              <span className="text-dark fw-bold"><i className="bi bi-cash-stack text-success me-1"></i> {job.salary}</span>
              <span><i className="bi bi-calendar-event me-1"></i> Posted on: {job.postedOn}</span>
            </div>

            <div className="pt-3 border-top d-flex justify-content-between align-items-center">
              <div>
                {hasApplied ? (
                  <span className="badge bg-success py-2 px-3 fs-6">
                    <i className="bi bi-check-circle-fill me-1"></i> Application Submitted!
                  </span>
                ) : user?.role === 'candidate' ? (
                  <button onClick={() => setShowModal(true)} className="btn btn-primary px-4 py-2 fw-semibold">
                    <i className="bi bi-send-fill me-1"></i> Apply for this Position
                  </button>
                ) : (
                  <span className="badge bg-secondary-subtle text-secondary py-2 px-3 fs-6 border">
                    <i className="bi bi-lock-fill me-1"></i> Candidate role required to apply
                  </span>
                )}
              </div>

              {user?.role === 'candidate' && hasApplied && (
                <Link to="/my-applications" className="btn btn-outline-primary btn-sm">
                  Track in My Applications <i className="bi bi-arrow-right ms-1"></i>
                </Link>
              )}
            </div>
          </div>

          <div className="card custom-card p-4 mb-4">
            <h5 className="fw-bold mb-3 text-dark">About the Role &amp; Responsibilities</h5>
            <p className="text-secondary leading-relaxed mb-4 job-description">{job.description}</p>

            <h5 className="fw-bold mb-3 text-dark">Required Technical Stack &amp; Skills</h5>
            <div className="d-flex flex-wrap gap-2 mb-4">
              {job.skills && job.skills.map((s, idx) => (
                <span key={idx} className="badge bg-light text-primary border px-3 py-2 fw-semibold">
                  <i className="bi bi-check2 text-success me-1"></i> {s}
                </span>
              ))}
            </div>

            <h5 className="fw-bold mb-2 text-dark">Compensation &amp; Corporate Perks</h5>
            <ul className="text-muted small leading-loose">
              <li>Competitive compensation structure ({job.salary})</li>
              <li>Health &amp; Medical Insurance Coverage for employee and dependents</li>
              <li>Flexible hybrid work culture with modern developer workstations</li>
              <li>Annual learning &amp; certification allowances</li>
            </ul>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content custom-card p-4">
              <div className="modal-header border-0 pb-0">
                <div>
                  <h4 className="modal-title fw-bold text-dark">Apply: {job.title}</h4>
                  <p className="text-muted small mb-0">{job.department} | {job.location}</p>
                </div>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>

              <div className="modal-body pt-3">
                {applySuccess ? (
                  <div className="alert alert-success text-center py-4">
                    <i className="bi bi-check-circle display-4 text-success d-block mb-2"></i>
                    <h5>Application Successfully Submitted!</h5>
                    <p className="small mb-0">Our Technical HR Recruiter will review your profile shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit}>
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Full Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          required
                          value={formData.candidateName}
                          onChange={(e) => setFormData({ ...formData, candidateName: e.target.value })}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Email Address *</label>
                        <input
                          type="email"
                          className="form-control"
                          required
                          value={formData.candidateEmail}
                          onChange={(e) => setFormData({ ...formData, candidateEmail: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Phone Number</label>
                        <input
                          type="tel"
                          className="form-control"
                          value={formData.candidatePhone}
                          onChange={(e) => setFormData({ ...formData, candidatePhone: e.target.value })}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">GitHub / Portfolio URL</label>
                        <input
                          type="url"
                          className="form-control"
                          placeholder="https://github.com/your-username"
                          value={formData.portfolioLink}
                          onChange={(e) => setFormData({ ...formData, portfolioLink: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Resume Google Drive / Cloud Link *</label>
                      <input
                        type="url"
                        className="form-control"
                        placeholder="https://drive.google.com/file/d/your-resume.pdf"
                        required
                        value={formData.resumeLink}
                        onChange={(e) => setFormData({ ...formData, resumeLink: e.target.value })}
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label small fw-semibold">Short Cover Note / Key Tech Highlights</label>
                      <textarea
                        className="form-control"
                        rows="3"
                        placeholder="Briefly describe your relevant tech experience..."
                        value={formData.coverNote}
                        onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                      ></textarea>
                    </div>

                    <div className="d-flex justify-content-end gap-2">
                      <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary fw-semibold px-4" disabled={submitting}>
                        {submitting ? 'Submitting Application...' : 'Submit Application'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

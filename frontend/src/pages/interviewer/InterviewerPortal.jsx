import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { interviewService } from '../../services/interviewService';
import { scorecardService } from '../../services/scorecardService';
import Loader from '../../components/Loader';

export default function InterviewerPortal() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [scoreForm, setScoreForm] = useState(null);

  const loadInterviews = async () => {
    setLoading(true);
    setError('');
    try {
      const data = user?.id
        ? await interviewService.getInterviewerInterviews(user.id)
        : await interviewService.getAllInterviews();
      setInterviews(data);
    } catch (err) {
      setError(err.message || 'Unable to load interviews.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInterviews();
  }, [user]);

  const submitScorecard = async (event) => {
    event.preventDefault();
    try {
      await scorecardService.submitScorecard(scoreForm);
      setScoreForm(null);
      await loadInterviews();
    } catch (err) {
      alert(err.message || 'Unable to submit scorecard.');
    }
  };

  if (loading) return <Loader message="Loading assigned interviews..." />;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-1">Interviewer Portal</h2>
      <p className="text-muted mb-4">View assigned interviews and submit evaluation scorecards.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && interviews.length === 0 ? (
        <div className="card custom-card text-center p-5">
          <i className="bi bi-calendar-x display-4 text-muted mb-3"></i>
          <h5>No interviews assigned</h5>
        </div>
      ) : (
        <div className="row g-4">
          {interviews.map((interview) => (
            <div className="col-12 col-lg-6" key={interview.id}>
              <div className="card custom-card p-4 h-100">
                <div className="d-flex justify-content-between gap-3">
                  <div>
                    <h5 className="fw-bold mb-1">{interview.jobTitle}</h5>
                    <p className="text-muted mb-2">{interview.candidateName}</p>
                  </div>
                  <span className="badge bg-primary-subtle text-primary h-100">{interview.status}</span>
                </div>
                <div className="small text-muted mb-3">
                  <div><i className="bi bi-calendar3 me-1"></i>{interview.date} at {interview.time}</div>
                  <div><i className="bi bi-camera-video me-1"></i>{interview.mode}</div>
                </div>
                {interview.meetingLink && (
                  <a href={interview.meetingLink} target="_blank" rel="noreferrer" className="btn btn-outline-primary btn-sm me-2">
                    Join Meeting
                  </a>
                )}
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setScoreForm({
                    interviewId: interview.id,
                    applicationId: interview.applicationId,
                    interviewerId: user?.id,
                    technicalScore: 3,
                    problemSolvingScore: 3,
                    communicationScore: 3,
                    comments: '',
                    recommendation: 'Hire'
                  })}
                >
                  Submit Scorecard
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {scoreForm && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <form className="modal-content p-4" onSubmit={submitScorecard}>
              <h5 className="fw-bold mb-3">Interview Scorecard</h5>
              {[
                ['technicalScore', 'Technical'],
                ['problemSolvingScore', 'Problem Solving'],
                ['communicationScore', 'Communication']
              ].map(([field, label]) => (
                <div className="mb-3" key={field}>
                  <label className="form-label">{label} (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.5"
                    className="form-control"
                    value={scoreForm[field]}
                    onChange={(event) => setScoreForm({ ...scoreForm, [field]: event.target.value })}
                    required
                  />
                </div>
              ))}
              <div className="mb-3">
                <label className="form-label">Recommendation</label>
                <select
                  className="form-select"
                  value={scoreForm.recommendation}
                  onChange={(event) => setScoreForm({ ...scoreForm, recommendation: event.target.value })}
                >
                  <option>Hire</option>
                  <option>Strong Hire</option>
                  <option>Hold</option>
                  <option>Reject</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Comments</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={scoreForm.comments}
                  onChange={(event) => setScoreForm({ ...scoreForm, comments: event.target.value })}
                />
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-outline-secondary" onClick={() => setScoreForm(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Scorecard</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

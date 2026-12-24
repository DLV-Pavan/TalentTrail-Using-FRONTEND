import React, { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import { interviewService } from '../services/interviewService';
import { applicationService } from '../services/applicationService';

export default function ScheduleInterviewModal({ application, onClose, onScheduled, changedByName = 'HR Recruiter' }) {
  const [interviewers, setInterviewers] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    interviewerId: '',
    date: tomorrow,
    time: '11:00',
    mode: 'Google Meet',
    meetingLink: 'https://meet.google.com/tt-tech-round',
    moveToInterviewStage: application?.stage !== 'Interview'
  });

  useEffect(() => {
    const loadInterviewers = async () => {
      try {
        const list = await userService.getInterviewers();
        setInterviewers(list);
        if (list.length > 0) {
          setFormData((prev) => ({ ...prev, interviewerId: list[0].id }));
        }
      } catch (err) {
        console.error('Failed to load interviewers:', err);
      }
    };
    loadInterviewers();
  }, []);

  if (!application) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const selectedInterviewer = interviewers.find((i) => String(i.id) === String(formData.interviewerId));

      await interviewService.scheduleInterview({
        applicationId: application.id,
        interviewerId: formData.interviewerId,
        interviewerName: selectedInterviewer?.name || 'Tech Interviewer',
        candidateName: application.candidateName,
        jobTitle: application.jobTitle || 'Technical Position',
        date: formData.date,
        time: formData.time,
        mode: formData.mode,
        meetingLink: formData.meetingLink,
        status: 'scheduled'
      });

      if (formData.moveToInterviewStage && application.stage !== 'Interview') {
        await applicationService.updateStage(application.id, 'Interview', changedByName);
      }

      if (onScheduled) onScheduled();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to schedule interview. Verify Spring Boot backend connection.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content custom-card p-4 border-0 shadow-lg">
          <div className="modal-header border-0 pb-2 px-0">
            <div>
              <h5 className="modal-title fw-bold text-dark">
                <i className="bi bi-calendar-plus text-primary me-2"></i>
                Schedule Technical Interview
              </h5>
              <p className="text-muted small mb-0">
                {application.candidateName} — {application.jobTitle || 'Technical Role'}
              </p>
            </div>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body px-0 pt-2">
            {error && (
              <div className="alert alert-danger py-2 small">
                <i className="bi bi-exclamation-triangle-fill me-1"></i> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Assign Tech Interviewer *</label>
                <select
                  className="form-select"
                  required
                  value={formData.interviewerId}
                  onChange={(e) => setFormData({ ...formData, interviewerId: e.target.value })}
                >
                  {interviewers.length === 0 ? (
                    <option value="4">David Chen (Staff Software Engineer / Tech Lead)</option>
                  ) : (
                    interviewers.map((inv) => (
                      <option key={inv.id} value={inv.id}>
                        {inv.name} ({inv.title || inv.department})
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-6">
                  <label className="form-label small fw-semibold">Interview Date *</label>
                  <input
                    type="date"
                    className="form-control"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="col-6">
                  <label className="form-label small fw-semibold">Start Time *</label>
                  <input
                    type="time"
                    className="form-control"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-5">
                  <label className="form-label small fw-semibold">Interview Mode</label>
                  <select
                    className="form-select"
                    value={formData.mode}
                    onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                  >
                    <option value="Google Meet">Google Meet</option>
                    <option value="Zoom">Zoom</option>
                    <option value="Microsoft Teams">Microsoft Teams</option>
                    <option value="On-site Technical">On-site Technical</option>
                  </select>
                </div>
                <div className="col-md-7">
                  <label className="form-label small fw-semibold">Meeting / Room Link</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="https://meet.google.com/..."
                    value={formData.meetingLink}
                    onChange={(e) => setFormData({ ...formData, meetingLink: e.target.value })}
                  />
                </div>
              </div>

              {application.stage !== 'Interview' && (
                <div className="form-check mb-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="moveToInterviewCheck"
                    checked={formData.moveToInterviewStage}
                    onChange={(e) => setFormData({ ...formData, moveToInterviewStage: e.target.checked })}
                  />
                  <label className="form-check-label small text-secondary" htmlFor="moveToInterviewCheck">
                    Automatically move candidate stage from <strong>{application.stage}</strong> to <strong>Interview</strong>
                  </label>
                </div>
              )}

              <div className="d-flex justify-content-end gap-2 pt-2 border-top">
                <button type="button" className="btn btn-outline-secondary btn-sm px-3" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm px-4 fw-semibold" disabled={submitting}>
                  {submitting ? 'Scheduling...' : 'Confirm Interview'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

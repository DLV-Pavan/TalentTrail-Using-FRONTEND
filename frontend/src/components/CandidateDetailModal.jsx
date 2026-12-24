import React, { useState, useEffect } from 'react';
import { interviewService } from '../services/interviewService';
import { scorecardService } from '../services/scorecardService';
import { applicationService } from '../services/applicationService';
import { computeScorecardAverage, getRecommendationBadgeClass } from '../constants/pipeline';
import StatusBadge from './StatusBadge';
import StarRating from './StarRating';
import Loader from './Loader';

export default function CandidateDetailModal({ application, onClose, onScheduleClick }) {
  const [interviews, setInterviews] = useState([]);
  const [scorecards, setScorecards] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!application) return;
    const loadDetails = async () => {
      setLoading(true);
      try {
        const [invData, scData, histData] = await Promise.all([
          interviewService.getInterviewsByApplication(application.id),
          scorecardService.getScorecardsByApplication(application.id),
          applicationService.getStageHistory(application.id)
        ]);
        setInterviews(invData);
        setScorecards(scData);
        setHistory(histData);
      } catch (err) {
        console.error('Failed to load candidate details:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [application]);

  if (!application) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)' }}>
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div className="modal-content custom-card p-4 border-0 shadow-lg">
          <div className="modal-header border-0 pb-3 px-0 border-bottom">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <h4 className="modal-title fw-bold text-dark mb-0">{application.candidateName}</h4>
                <StatusBadge stage={application.stage} />
              </div>
              <div className="text-muted small">
                Applying for <strong className="text-dark">{application.jobTitle || 'Tech Role'}</strong>
                {application.department && ` • ${application.department}`}
              </div>
            </div>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body px-0 pt-3">
            <div className="p-3 bg-light rounded-3 border mb-4">
              <div className="row g-2 align-items-center small">
                <div className="col-md-6">
                  <div><i className="bi bi-envelope text-primary me-2"></i>{application.candidateEmail}</div>
                  {application.candidatePhone && (
                    <div className="mt-1"><i className="bi bi-telephone text-success me-2"></i>{application.candidatePhone}</div>
                  )}
                  <div className="mt-1 text-muted">
                    <i className="bi bi-calendar3 me-2"></i>Applied: {application.appliedOn} • Updated: {application.updatedOn}
                  </div>
                </div>
                <div className="col-md-6 text-md-end d-flex flex-wrap gap-2 justify-content-md-end">
                  {application.resumeLink && (
                    <a href={application.resumeLink} target="_blank" rel="noreferrer" className="btn btn-outline-primary btn-sm">
                      <i className="bi bi-file-earmark-pdf me-1"></i> Resume
                    </a>
                  )}
                  {application.portfolioLink && (
                    <a href={application.portfolioLink} target="_blank" rel="noreferrer" className="btn btn-outline-dark btn-sm">
                      <i className="bi bi-github me-1"></i> Portfolio
                    </a>
                  )}
                  {onScheduleClick && (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        onClose();
                        onScheduleClick(application);
                      }}
                    >
                      <i className="bi bi-calendar-plus me-1"></i> Schedule Interview
                    </button>
                  )}
                </div>
              </div>
              {application.coverNote && (
                <div className="mt-2 pt-2 border-top small text-secondary fst-italic">
                  "{application.coverNote}"
                </div>
              )}
            </div>

            {loading ? (
              <Loader message="Loading evaluations and timeline..." />
            ) : (
              <div className="row g-4">
                <div className="col-12 col-lg-7">
                  <h6 className="fw-bold text-dark mb-2">
                    <i className="bi bi-clipboard2-check text-primary me-2"></i>
                    Technical Scorecards ({scorecards.length})
                  </h6>
                  {scorecards.length === 0 ? (
                    <div className="p-3 border rounded-3 text-muted small mb-4">
                      No technical evaluation scorecards submitted yet.
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-3 mb-4">
                      {scorecards.map((sc) => {
                        const avg = computeScorecardAverage(sc);
                        return (
                          <div key={sc.id} className="p-3 border rounded-3 bg-white shadow-sm">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                              <span className={`badge ${getRecommendationBadgeClass(sc.recommendation)}`}>
                                {sc.recommendation}
                              </span>
                              <span className="fw-bold text-primary small">Overall: {avg} / 5.0</span>
                            </div>
                            <div className="d-flex flex-column gap-2 mb-2">
                              <StarRating label="Technical Stack" value={sc.technicalScore} readOnly />
                              <StarRating label="Problem Solving" value={sc.problemSolvingScore} readOnly />
                              <StarRating label="Communication" value={sc.communicationScore} readOnly />
                            </div>
                            {sc.comments && (
                              <p className="small text-secondary mb-1 mt-2 pt-2 border-top">
                                "{sc.comments}"
                              </p>
                            )}
                            <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                              Submitted on {sc.submittedOn}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <h6 className="fw-bold text-dark mb-2">
                    <i className="bi bi-camera-video text-info me-2"></i>
                    Scheduled Interviews ({interviews.length})
                  </h6>
                  {interviews.length === 0 ? (
                    <div className="p-3 border rounded-3 text-muted small">
                      No interviews scheduled for this candidate yet.
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-2">
                      {interviews.map((inv) => (
                        <div key={inv.id} className="p-3 border rounded-3 bg-light d-flex justify-content-between align-items-center">
                          <div>
                            <div className="fw-semibold small text-dark">
                              Interviewer: {inv.interviewerName}
                            </div>
                            <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                              {inv.date} at {inv.time} • {inv.mode}
                            </div>
                          </div>
                          <div className="d-flex align-items-center gap-2">
                            <span className={`badge ${inv.status === 'completed' ? 'bg-success' : 'bg-warning text-dark'}`}>
                              {inv.status}
                            </span>
                            {inv.meetingLink && (
                              <a href={inv.meetingLink} target="_blank" rel="noreferrer" className="btn btn-outline-primary btn-sm py-0 px-2">
                                Join
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="col-12 col-lg-5">
                  <h6 className="fw-bold text-dark mb-2">
                    <i className="bi bi-clock-history text-secondary me-2"></i>
                    Pipeline Audit History ({history.length})
                  </h6>
                  {history.length === 0 ? (
                    <div className="p-3 border rounded-3 text-muted small">
                      No stage transitions recorded.
                    </div>
                  ) : (
                    <div className="border-start border-2 border-primary ps-3 ms-2 d-flex flex-column gap-3">
                      {history.map((item) => (
                        <div key={item.id} className="position-relative">
                          <div className="small fw-semibold text-dark">
                            {item.fromStage === 'None' ? (
                              <>Submitted → <span className="text-primary">{item.toStage}</span></>
                            ) : (
                              <>{item.fromStage} → <span className="text-primary">{item.toStage}</span></>
                            )}
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                            By {item.changedBy}
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                            {item.changedOn}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer border-0 px-0 pt-3 border-top">
            <button type="button" className="btn btn-secondary btn-sm px-4" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

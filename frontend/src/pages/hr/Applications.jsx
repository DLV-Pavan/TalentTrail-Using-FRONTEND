import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { applicationService } from '../../services/applicationService';
import Loader from '../../components/Loader';
import ScheduleInterviewModal from '../../components/ScheduleInterviewModal';

const stages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'];

export default function Applications() {
  const [searchParams] = useSearchParams();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stageFilter, setStageFilter] = useState(searchParams.get('stage') || 'All');
  const [selectedApplication, setSelectedApplication] = useState(null);

  const loadApplications = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await applicationService.getAllApplications();
      setApplications(data);
    } catch (err) {
      setError(err.message || 'Unable to load applicant records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const filteredApplications = stageFilter === 'All'
    ? applications
    : applications.filter((application) => application.stage === stageFilter);

  const updateStage = async (applicationId, stage) => {
    try {
      await applicationService.updateStage(applicationId, stage, 'Sarah Jenkins');
      await loadApplications();
    } catch (err) {
      alert(err.message || 'Unable to update application stage.');
    }
  };

  if (loading) return <Loader message="Loading applicant records..." />;

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Applicant Records</h2>
          <p className="text-muted mb-0">Review candidates and update hiring stages.</p>
        </div>
        <select
          className="form-select w-auto"
          value={stageFilter}
          onChange={(event) => setStageFilter(event.target.value)}
        >
          <option value="All">All Stages</option>
          {stages.map((stage) => (
            <option key={stage} value={stage}>{stage}</option>
          ))}
        </select>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && filteredApplications.length === 0 ? (
        <div className="card custom-card text-center p-5">
          <h5>No applicant records found</h5>
        </div>
      ) : (
        <div className="card custom-card shadow-sm">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Candidate</th>
                  <th>Job</th>
                  <th>Applied On</th>
                  <th>Resume</th>
                  <th>Stage</th>
                  <th>Interview</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((application) => (
                  <tr key={application.id}>
                    <td>
                      <div className="fw-semibold">{application.candidateName}</div>
                      <div className="small text-muted">{application.candidateEmail}</div>
                    </td>
                    <td>
                      <div className="fw-semibold">{application.jobTitle}</div>
                      <div className="small text-muted">{application.department}</div>
                    </td>
                    <td>{application.appliedOn || '-'}</td>
                    <td>
                      {application.resumeLink ? (
                        <a href={application.resumeLink} target="_blank" rel="noreferrer" className="btn btn-outline-primary btn-sm">
                          Open Resume
                        </a>
                      ) : '-'}
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={application.stage}
                        onChange={(event) => updateStage(application.id, event.target.value)}
                      >
                        {stages.map((stage) => (
                          <option key={stage} value={stage}>{stage}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm text-nowrap px-3 fw-semibold"
                        title="Schedule a technical interview"
                        onClick={() => setSelectedApplication(application)}
                      >
                        <i className="bi bi-calendar-plus me-1"></i>
                        Schedule Interview
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {selectedApplication && (
        <ScheduleInterviewModal
          application={selectedApplication}
          changedByName="Sarah Jenkins"
          onClose={() => setSelectedApplication(null)}
          onScheduled={() => loadApplications()}
        />
      )}
    </div>
  );
}

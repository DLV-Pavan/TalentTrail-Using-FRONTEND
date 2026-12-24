
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { analyticsService } from '../../services/analyticsService';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';

export default function HRDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      try {
        const [jobData, applicationData, summaryData] = await Promise.all([
          jobService.getAllJobs(),
          applicationService.getAllApplications(),
          analyticsService.getExecutiveSummary()
        ]);
        setJobs(jobData);
        setApplications(applicationData);
        setSummary(summaryData);
      } catch (error) {
        console.error('Unable to load HR dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) return <Loader message="Loading HR dashboard..." />;

  const openJobs = jobs.filter((job) => job.status === 'open').length;
  const stageCounts = summary?.pipelineStageCounts || {};

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">HR Dashboard</h2>
          <p className="text-muted mb-0">Manage recruitment activity and candidate progress.</p>
        </div>
        <Link to="/hr/jobs/new" className="btn btn-primary">
          <i className="bi bi-plus-lg me-1"></i> Post New Job
        </Link>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="Open Jobs" value={openJobs} icon="bi-briefcase" badgeText="Active" badgeColor="bg-primary" />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="Applications" value={applications.length} icon="bi-person-lines-fill" badgeText="Candidates" badgeColor="bg-info" />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="In Interview" value={stageCounts.Interview || 0} icon="bi-camera-video" badgeText="Scheduled" badgeColor="bg-warning" />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="Hired" value={stageCounts.Hired || 0} icon="bi-person-check" badgeText="Completed" badgeColor="bg-success" />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-md-4">
          <Link to="/hr/jobs" className="text-decoration-none">
            <div className="card p-4 shadow-sm h-100 custom-card">
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle bg-primary-subtle text-primary p-3 me-3">
                  <i className="bi bi-briefcase fs-4"></i>
                </div>
                <h5 className="mb-0 text-dark fw-bold">Manage Jobs</h5>
              </div>
              <p className="text-muted mb-0">Create, edit, close, or delete job postings.</p>
            </div>
          </Link>
        </div>
        <div className="col-12 col-md-4">
          <Link to="/hr/applications" className="text-decoration-none">
            <div className="card p-4 shadow-sm h-100 custom-card">
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle bg-info-subtle text-info p-3 me-3">
                  <i className="bi bi-person-lines-fill fs-4"></i>
                </div>
                <h5 className="mb-0 text-dark fw-bold">Applications</h5>
              </div>
              <p className="text-muted mb-0">Review candidate profiles and update hiring stages.</p>
            </div>
          </Link>
        </div>
        <div className="col-12 col-md-4">
          <Link to="/hr/applications?stage=Interview" className="text-decoration-none">
            <div className="card p-4 shadow-sm h-100 custom-card">
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle bg-warning-subtle text-warning p-3 me-3">
                  <i className="bi bi-kanban fs-4"></i>
                </div>
                <h5 className="mb-0 text-dark fw-bold">Hiring Pipeline</h5>
              </div>
              <p className="text-muted mb-0">Track candidates currently in the interview stage.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

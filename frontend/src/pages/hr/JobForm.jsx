import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { jobService } from '../../services/jobService';

const emptyJob = {
  title: '',
  department: '',
  location: '',
  type: 'Full-time',
  experience: '',
  salary: '',
  description: '',
  skills: [],
  status: 'open'
};

export default function JobForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(emptyJob);
  const [skillsText, setSkillsText] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    jobService.getJobById(id)
      .then((data) => {
        setJob(data);
        setSkillsText((data.skills || []).join(', '));
      })
      .catch((err) => setError(err.message || 'Unable to load this job.'));
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setJob((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...job,
      skills: skillsText.split(',').map((skill) => skill.trim()).filter(Boolean)
    };

    try {
      if (id) {
        await jobService.updateJob(id, payload);
      } else {
        await jobService.createJob(payload);
      }
      navigate('/hr/jobs');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Unable to save job.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="card custom-card shadow-sm">
        <div className="card-header bg-white border-bottom px-4 py-3">
          <h4 className="mb-0 fw-bold">{id ? 'Edit Job Opportunity' : 'Post a Job Opportunity'}</h4>
        </div>
        <div className="card-body p-4">
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-8">
                <label className="form-label fw-semibold">Job Title *</label>
                <input className="form-control" name="title" value={job.title} onChange={handleChange} required />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-semibold">Department *</label>
                <input className="form-control" name="department" value={job.department} onChange={handleChange} required />
              </div>
              <div className="col-md-5">
                <label className="form-label fw-semibold">Location *</label>
                <input className="form-control" name="location" value={job.location} onChange={handleChange} required />
              </div>
              <div className="col-md-3">
                <label className="form-label fw-semibold">Employment Type *</label>
                <select className="form-select" name="type" value={job.type} onChange={handleChange}>
                  <option>Full-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                  <option>Remote</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-semibold">Experience</label>
                <input className="form-control" name="experience" value={job.experience || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Salary / Package</label>
                <input className="form-control" name="salary" value={job.salary || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Status</label>
                <select className="form-select" name="status" value={job.status} onChange={handleChange}>
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">Required Skills *</label>
                <input
                  className="form-control"
                  value={skillsText}
                  onChange={(event) => setSkillsText(event.target.value)}
                  placeholder="Core Java, Spring Boot, Hibernate, SQL"
                />
                <div className="form-text">Separate skills with commas.</div>
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">Job Description / Job Details *</label>
                <textarea
                  className="form-control"
                  name="description"
                  rows="14"
                  value={job.description}
                  onChange={handleChange}
                  required
                  placeholder="Company, eligibility, responsibilities, salary progression, work details and selection process"
                />
              </div>
            </div>
            <div className="d-flex justify-content-end gap-2 mt-4">
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/hr/jobs')} disabled={saving}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary px-4" disabled={saving}>
                {saving ? 'Saving...' : id ? 'Update Opportunity' : 'Publish Opportunity'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

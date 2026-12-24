
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { jobService } from '../../services/jobService';

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    department: '',
    type: '',
    experience: '',
    salary: '',
    skills: [],
    status: 'open'
  });

  const [editingId, setEditingId] = useState(null);

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await jobService.getAllJobs();
      setJobs(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load jobs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Create or update job
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await jobService.updateJob(editingId, formData);
        alert('Job updated successfully!');
      } else {
        await jobService.createJob(formData);
        alert('Job created successfully!');
      }

      resetForm();
      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to save job.');
    }
  };

  // Edit job
  const handleEdit = (job) => {
    setEditingId(job.id);

    setFormData({
      title: job.title || '',
      description: job.description || '',
      location: job.location || '',
      department: job.department || '',
      type: job.type || '',
      experience: job.experience || '',
      salary: job.salary || '',
      skills: job.skills || [],
      status: job.status || 'open'
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Change job status
  const handleStatus = async (job) => {
    try {
      await jobService.toggleJobStatus(job.id, job.status);

      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to update status.');
    }
  };

  // Delete job
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      await jobService.deleteJob(id);
      alert('Job deleted successfully!');
      fetchJobs();
    } catch (err) {
      alert(err.message || 'Unable to delete job.');
    }
  };

  const resetForm = () => {
    setEditingId(null);

    setFormData({
      title: '',
      description: '',
      location: '',
      department: '',
      type: '',
      experience: '',
      salary: '',
      skills: [],
      status: 'open'
    });
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Jobs</h2>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary" onClick={fetchJobs}>
            Refresh Jobs
          </button>
          <Link className="btn btn-primary" to="/hr/jobs/new">
            Add New Job
          </Link>
        </div>
      </div>

      {/* Job Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-header">
          <h5 className="mb-0">
            {editingId ? 'Edit Job' : 'Create New Job'}
          </h5>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Job Title</label>
              <input
                type="text"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                className="form-control"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Department</label>
                <input
                  type="text"
                  name="department"
                  className="form-control"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Employment Type</label>
                <select
                  name="type"
                  className="form-select"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Employment Type</option>
                  <option value="Full-time">Full Time</option>
                  <option value="Part-time">Part Time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary me-2">
              {editingId ? 'Update Job' : 'Create Job'}
            </button>

            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="card shadow-sm">
        <div className="card-header">
          <h5 className="mb-0">All Job Postings</h5>
        </div>

        <div className="card-body">
          {loading && <p>Loading jobs...</p>}

          {error && <div className="alert alert-danger">{error}</div>}

          {!loading && !error && jobs.length === 0 && (
            <p className="text-muted">No jobs found.</p>
          )}

          {!loading && jobs.length > 0 && (
            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Employment Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.id}>
                      <td>{job.id}</td>
                      <td>{job.title}</td>
                      <td>{job.location}</td>
                      <td>{job.type}</td>
                      <td>
                        <span className={`badge ${
                          job.status === 'open'
                            ? 'bg-success'
                            : 'bg-secondary'
                        }`}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2 mb-1"
                          onClick={() => handleEdit(job)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-sm btn-info me-2 mb-1"
                          onClick={() => handleStatus(job)}
                        >
                          Toggle Status
                        </button>

                        <button
                          className="btn btn-sm btn-danger mb-1"
                          onClick={() => handleDelete(job.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageJobs;

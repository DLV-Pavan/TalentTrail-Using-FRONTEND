import api from '../api/axios';

export const jobService = {
  getAllJobs: async (params = {}) => {
    const response = await api.get('/jobs', { params });
    return response.data;
  },

  getJobById: async (id) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  },

  createJob: async (jobData) => {
    const response = await api.post('/jobs', {
      ...jobData,
      status: jobData.status || 'open'
    });
    return response.data;
  },

  updateJob: async (id, updatedData) => {
    const response = await api.put(`/jobs/${id}`, updatedData);
    return response.data;
  },

  toggleJobStatus: async (id, currentStatus) => {
    const newStatus = currentStatus === 'open' ? 'closed' : 'open';
    const response = await api.patch(`/jobs/${id}/status`, { status: newStatus });
    return response.data;
  },

  deleteJob: async (id) => {
    const response = await api.delete(`/jobs/${id}`);
    return response.data;
  }
};

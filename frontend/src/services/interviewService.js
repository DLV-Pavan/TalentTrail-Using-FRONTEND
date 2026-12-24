import api from '../api/axios';

export const interviewService = {
  getAllInterviews: async (params = {}) => {
    const response = await api.get('/interviews', { params });
    return response.data;
  },

  getInterviewerInterviews: async (interviewerId) => {
    const response = await api.get('/interviews', { params: { interviewerId } });
    return response.data;
  },

  getInterviewsByApplication: async (applicationId) => {
    const response = await api.get('/interviews', { params: { applicationId } });
    return response.data;
  },

  scheduleInterview: async (interviewData) => {
    const response = await api.post('/interviews', {
      ...interviewData,
      applicationId: Number(interviewData.applicationId),
      interviewerId: Number(interviewData.interviewerId),
      status: interviewData.status || 'scheduled'
    });
    return response.data;
  },

  updateInterviewStatus: async (id, status) => {
    const response = await api.patch(`/interviews/${id}/status`, { status });
    return response.data;
  },

  updateInterview: async (id, updatedData) => {
    const response = await api.patch(`/interviews/${id}`, updatedData);
    return response.data;
  }
};

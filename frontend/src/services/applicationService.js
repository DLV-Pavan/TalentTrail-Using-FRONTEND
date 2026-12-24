import api from '../api/axios';

export const applicationService = {
  getAllApplications: async (params = {}) => {
    const response = await api.get('/applications', { params });
    return response.data;
  },

  getCandidateApplications: async (candidateId) => {
    const response = await api.get(`/applications`, { params: { candidateId } });
    return response.data;
  },

  hasApplied: async (candidateId, jobId) => {
    const response = await api.get('/applications/exists', {
      params: { candidateId, jobId }
    });
    return Boolean(response.data?.applied);
  },

  submitApplication: async (appData) => {
    const response = await api.post('/applications', {
      ...appData,
      jobId: Number(appData.jobId),
      candidateId: appData.candidateId ? String(appData.candidateId) : null
    });
    return response.data;
  },

  getStageHistory: async (applicationId) => {
    const response = await api.get(`/applications/${applicationId}/history`);
    return response.data;
  },

  getAllStageHistory: async () => {
    const response = await api.get('/stage-history');
    return response.data;
  },

  updateStage: async (applicationId, newStage, changedByName = 'HR Recruiter') => {
    const response = await api.patch(`/applications/${applicationId}/stage`, {
      stage: newStage,
      changedBy: changedByName
    });
    return response.data;
  }
};

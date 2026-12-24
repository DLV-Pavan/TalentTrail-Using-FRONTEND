import api from '../api/axios';

export const scorecardService = {
  getAllScorecards: async (params = {}) => {
    const response = await api.get('/scorecards', { params });
    return response.data;
  },

  getScorecardsByApplication: async (applicationId) => {
    const response = await api.get('/scorecards', { params: { applicationId } });
    return response.data;
  },

  getScorecardsByInterviewer: async (interviewerId) => {
    const response = await api.get('/scorecards', { params: { interviewerId } });
    return response.data;
  },

  submitScorecard: async (scorecardData) => {
    const payload = {
      ...scorecardData,
      interviewId: Number(scorecardData.interviewId),
      applicationId: Number(scorecardData.applicationId),
      interviewerId: Number(scorecardData.interviewerId),
      technicalScore: Number(scorecardData.technicalScore),
      problemSolvingScore: Number(scorecardData.problemSolvingScore),
      communicationScore: Number(scorecardData.communicationScore)
    };
    const response = await api.post('/scorecards', payload);
    return response.data;
  },

  updateScorecard: async (id, updatedData) => {
    const payload = {
      ...updatedData,
      technicalScore: Number(updatedData.technicalScore),
      problemSolvingScore: Number(updatedData.problemSolvingScore),
      communicationScore: Number(updatedData.communicationScore)
    };
    const response = await api.patch(`/scorecards/${id}`, payload);
    return response.data;
  }
};

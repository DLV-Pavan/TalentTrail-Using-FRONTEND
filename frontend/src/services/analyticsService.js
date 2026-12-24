import api from '../api/axios';

export const analyticsService = {
  getExecutiveSummary: async () => {
    const response = await api.get('/analytics/summary');
    return response.data;
  }
};

import api from './client';

export const getPortfolios = async () => {
  const response = await api.get('/portfolios');
  return response.data;
};

export const createPortfolio = async (payload) => {
  const response = await api.post('/portfolios', payload);
  return response.data;
};

export const getPortfolioById = async (id) => {
  const response = await api.get(`/portfolios/${id}`);
  return response.data;
};
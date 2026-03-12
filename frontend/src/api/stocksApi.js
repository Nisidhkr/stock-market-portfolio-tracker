import api from './client';

export const getStocks = async () => {
  const response = await api.get('/stocks');
  return response.data;
};

export const searchStocks = async (q) => {
  const response = await api.get(`/stocks/search?q=${encodeURIComponent(q)}`);
  return response.data;
};
import api from './client';

export const getWatchlists = async () => {
  const response = await api.get('/watchlists');
  return response.data;
};

export const createWatchlist = async (payload) => {
  const response = await api.post('/watchlists', payload);
  return response.data;
};

export const addWatchlistItem = async (watchlistId, payload) => {
  const response = await api.post(`/watchlists/${watchlistId}/items`, payload);
  return response.data;
};

export const removeWatchlistItem = async (watchlistId, stockId) => {
  const response = await api.delete(`/watchlists/${watchlistId}/items/${stockId}`);
  return response.data;
};
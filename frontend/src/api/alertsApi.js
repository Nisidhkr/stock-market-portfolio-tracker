import api from './client';

export const getAlerts = async () => {
  const response = await api.get('/alerts');
  return response.data;
};

export const createAlert = async (payload) => {
  const response = await api.post('/alerts', payload);
  return response.data;
};

export const updateAlert = async (id, payload) => {
  const response = await api.put(`/alerts/${id}`, payload);
  return response.data;
};

export const deleteAlert = async (id) => {
  const response = await api.delete(`/alerts/${id}`);
  return response.data;
};
import { apiRequest } from './api.js';
export const incidentsApi = {
  list: token => apiRequest('/incidents', { token }),
  create: (payload, token) => apiRequest('/incidents', { method: 'POST', body: JSON.stringify(payload), token }),
  update: (id, payload, token) => apiRequest(`/incidents/${id}`, { method: 'PATCH', body: JSON.stringify(payload), token })
};
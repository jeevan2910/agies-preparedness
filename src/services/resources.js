import { apiRequest } from './api.js';
export const resourcesApi = {
  list: token => apiRequest('/resources', { token }),
  create: (payload, token) => apiRequest('/resources', { method: 'POST', body: JSON.stringify(payload), token }),
  update: (id, payload, token) => apiRequest(`/resources/${id}`, { method: 'PATCH', body: JSON.stringify(payload), token })
};
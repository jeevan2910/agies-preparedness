import { apiRequest } from './api.js';
export const responsesApi = {
  list: token => apiRequest('/responses', { token }),
  create: (payload, token) => apiRequest('/responses', { method: 'POST', body: JSON.stringify(payload), token }),
  update: (id, payload, token) => apiRequest(`/responses/${id}`, { method: 'PATCH', body: JSON.stringify(payload), token })
};
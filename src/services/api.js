const base = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
export async function apiRequest(path, { token, ...options } = {}) {
  if (!base) throw new Error('API base URL is not configured. Use demo mode or set VITE_API_BASE_URL.');
  const response = await fetch(`${base}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
  });
  if (response.status === 401) { sessionStorage.removeItem('aegis-user'); window.location.assign('/login'); throw new Error('Session expired. Please sign in again.'); }
  if (!response.ok) throw new Error((await response.text()) || `Request failed (${response.status})`);
  return response.status === 204 ? null : response.json();
}
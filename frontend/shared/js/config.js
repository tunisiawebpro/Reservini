const isLocalDevelopment = ['localhost', '127.0.0.1'].includes(window.location.hostname);

export const API_BASE_URL = isLocalDevelopment
  ? 'http://localhost:5000/api/v1'
  : '/api/v1';

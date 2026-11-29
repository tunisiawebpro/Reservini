import app from '../backend/src/server.js';

export default function handler(req, res) {
  const requestUrl = new URL(req.url, 'http://localhost');
  const apiPath = requestUrl.searchParams.get('path');

  if (!apiPath) {
    return res.status(400).json({ error: 'API path is required.' });
  }

  requestUrl.searchParams.delete('path');
  const query = requestUrl.searchParams.toString();
  req.url = `/api/v1/${apiPath}${query ? `?${query}` : ''}`;

  return app(req, res);
}

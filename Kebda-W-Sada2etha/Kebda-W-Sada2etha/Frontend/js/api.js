// All pages and API routes are served by the same Express app.
async function apiRequest(route, options) {
  const response = await fetch('/api' + route, options);
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || 'The request failed.');
    error.code = data.code;
    throw error;
  }
  return data;
}

function sendJson(method, data) {
  return {
    method: method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  };
}


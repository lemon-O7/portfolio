export function notFoundHandler(_req, res) {
  res.status(404).json({ error: 'Route not found.' });
}

export function errorHandler(err, _req, res, _next) {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }

  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload is too large.' });
  }

  if (err?.name === 'ValidationError') {
    return res.status(400).json({ error: 'Invalid input data.' });
  }

  const statusCode =
    Number.isInteger(err?.statusCode) && err.statusCode >= 400 && err.statusCode < 600
      ? err.statusCode
      : 500;

  const message =
    statusCode < 500 && err?.message ? err.message : 'An unexpected server error occurred.';

  return res.status(statusCode).json({ error: message });
}

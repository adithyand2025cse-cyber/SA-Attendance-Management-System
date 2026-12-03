export function errorHandler(error, _req, res, _next) {
  const status = error.name === 'ValidationError' || error.name === 'CastError' ? 400 : error.code === 11000 ? 409 : 500
  res.status(status).json({ message: status === 500 ? 'An unexpected server error occurred' : error.message })
}

// Wraps an async route handler so any error is passed to the error middleware.
// This removes the need for try/catch in every controller.
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;

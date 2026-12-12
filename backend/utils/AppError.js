// A small custom error that carries an HTTP status code.
// Usage: throw new AppError("Transaction not found", 404);
class AppError extends Error {
  constructor(message, statusCode = 500, errors = undefined) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors; // optional list of field errors
  }
}

module.exports = AppError;

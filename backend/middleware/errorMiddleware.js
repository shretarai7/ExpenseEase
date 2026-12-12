const AppError = require("../utils/AppError");

// Runs when no route matched the request.
const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

// Central error handler: every error ends up here and is sent as safe JSON.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong.";
  let errors = err.errors;

  // Mongoose validation error (schema rules)
  if (err.name === "ValidationError" && err.errors) {
    statusCode = 400;
    errors = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }));
    message = errors[0]?.message || "Validation failed.";
  }

  // Invalid ObjectId or bad data type
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid value for ${err.path}.`;
  }

  // Duplicate key (e.g. email already registered)
  if (err.code === 11000) {
    statusCode = 409;
    message = "An account with this email already exists.";
  }

  // Malformed JSON body
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON in request body.";
  }

  // Log unexpected errors on the server, but never leak details to the client.
  if (statusCode >= 500) {
    console.error(err);
    message = "Internal server error. Please try again later.";
    errors = undefined;
  }

  res.status(statusCode).json({ success: false, message, ...(errors && { errors }) });
};

module.exports = { notFound, errorHandler };

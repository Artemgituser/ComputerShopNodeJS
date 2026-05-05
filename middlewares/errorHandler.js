import { HttpError } from "../tools.js";

/**
 * Global Error Handling Middleware
 * Catch-all for errors thrown in the application.
 * Returns standard JSON responses based on the error type.
 */
const errorHandler = (err, req, res, next) => {
  // Log the error for internal tracking (exclude in production if needed)
  console.error(`[Error] ${err.name}: ${err.message}`);
  if (err.stack) {
    console.error(err.stack);
  }

  // Handle custom HttpError instances
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      status: "error",
      error: err.name,
      message: err.message,
    });
  }

  // Handle Sequelize validation or constraint errors
  if (err.name === "SequelizeValidationError" || err.name === "SequelizeUniqueConstraintError") {
    return res.status(400).json({
      status: "error",
      error: "ValidationError",
      message: err.errors.map((e) => e.message).join(", "),
    });
  }

  // Fallback for generic errors
  const statusCode = err.statusCode || 500;
  const message = err.message || "An unexpected error occurred";

  res.status(statusCode).json({
    status: "error",
    error: err.name || "InternalServerError",
    message: message,
    // Only include stack trace in non-production environments
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
};

export default errorHandler;

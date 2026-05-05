/**
 * Custom Exception Error Classes for HTTP status codes.
 * Senior-level implementation following standard JavaScript Error inheritance.
 */

class HttpError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

class BadRequestError extends HttpError {
  constructor(message = "Bad Request") {
    super(message, 400);
  }
}

class UnauthorizedError extends HttpError {
  constructor(message = "Unauthorized - Authentication is required") {
    super(message, 401);
  }
}

class ForbiddenError extends HttpError {
  constructor(message = "Forbidden - You do not have permission to access this resource") {
    super(message, 403);
  }
}

class NotFoundError extends HttpError {
  constructor(message = "Not Found - The requested resource does not exist") {
    super(message, 404);
  }
}

class InternalServerError extends HttpError {
  constructor(message = "Internal Server Error - Something went wrong on our end") {
    super(message, 500);
  }
}

class ServiceUnavailableError extends HttpError {
  constructor(message = "Service Unavailable - The server is temporarily unable to handle the request") {
    super(message, 503);
  }
}

export {
  HttpError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  InternalServerError,
  ServiceUnavailableError
};

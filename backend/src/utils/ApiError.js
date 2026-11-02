export class ApiError extends Error {
  constructor(message, statusCode = 500, errors = undefined) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export const badRequestError = (message = "Bad Request", errors) =>
  new ApiError(message, 400, errors);

export const unauthorizedError = (message = "Unauthorized") =>
  new ApiError(message, 401);

export const forbiddenError = (message = "Forbidden") =>
  new ApiError(message, 403);

export const notFoundError = (message = "Resource not found") =>
  new ApiError(message, 404);

export const conflictError = (message = "Conflict", errors) =>
  new ApiError(message, 409, errors);

export const validationError = (message = "Validation failed", errors) =>
  new ApiError(message, 422, errors);

export const tooManyRequestsError = (message = "Too many requests") =>
  new ApiError(message, 429);

export const internalServerError = (message = "Internal Server Error") =>
  new ApiError(message, 500);

// Turns any thrown error (mongoose, JSON parse, ApiError, unknown) into an ApiError.
export const normalizeError = (err) => {
  if (err instanceof ApiError) return err;

  switch (err.name) {
    case "ValidationError": {
      const errors = Object.values(err.errors).map((e) => ({
        field: e.path,
        message: e.message,
      }));
      return validationError("Validation failed", errors);
    }
    case "CastError":
      return badRequestError(`Invalid ${err.path}: ${err.value}`);
    case "DocumentNotFoundError":
      return notFoundError();
    case "StrictModeError":
      return badRequestError(err.message);
  }

  // Duplicate key (MongoServerError E11000)
  if (err.code === 11000) {
    const fields = Object.keys(err.keyValue || {});
    return conflictError(
      `Duplicate value for: ${fields.join(", ")}`,
      err.keyValue,
    );
  }

  // Malformed JSON body from express.json()
  if (err.type === "entity.parse.failed") {
    return badRequestError("Invalid JSON payload");
  }

  if (err.status >= 400 && err.status < 500) {
    return new ApiError(err.message, err.status);
  }

  return internalServerError();
};

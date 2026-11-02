import { logger } from "../config/logger.js";
import { errorResponse } from "../utils/api-response.js";
import { normalizeError, notFoundError } from "../utils/api-error.js";

export const notFoundHandler = (req, res, next) => {
  next(notFoundError(`Route not found: ${req.method} ${req.originalUrl}`));
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  const apiError = normalizeError(err);

  if (apiError.statusCode >= 500) logger.error(err);
  else
    logger.warn(
      `${req.method} ${req.originalUrl} -> ${apiError.statusCode} ${apiError.message}`,
    );

  return errorResponse({
    res,
    message: apiError.message,
    statusCode: apiError.statusCode,
    errors: apiError.errors,
  });
};

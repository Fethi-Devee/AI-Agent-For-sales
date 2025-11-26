// src/helpers/asyncHandler.js
/**
 * Wrapper for async functions to avoid try/catch repetition.
 * Any thrown error is automatically forwarded to Express error middleware.
 */

export default fn => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

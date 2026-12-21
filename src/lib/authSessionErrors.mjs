export function createSessionError(message, status) {
  const error = new Error(String(message || "We could not create a secure session. Please try again."));
  error.code = status >= 500 ? "session/unavailable" : "session/failed";
  error.isSessionError = true;
  error.retryable = status >= 500;
  error.status = status;
  return error;
}

export function isRetryableSessionError(error) {
  return error?.isSessionError === true
    && error?.retryable === true
    && error?.status >= 500;
}

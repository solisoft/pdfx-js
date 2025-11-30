/**
 * Base error class for all Pdfx errors
 */
class PdfxError extends Error {
  constructor(message) {
    super(message);
    this.name = 'PdfxError';
  }
}

/**
 * Raised when authentication fails (invalid API key)
 */
class AuthenticationError extends PdfxError {
  constructor(message) {
    super(message);
    this.name = 'AuthenticationError';
  }
}

/**
 * Raised when the request is invalid (bad parameters)
 */
class RequestError extends PdfxError {
  constructor(message) {
    super(message);
    this.name = 'RequestError';
  }
}

/**
 * Raised when the server returns a 5xx error
 */
class ServerError extends PdfxError {
  constructor(message) {
    super(message);
    this.name = 'ServerError';
  }
}

/**
 * Raised when a network error occurs
 */
class NetworkError extends PdfxError {
  constructor(message) {
    super(message);
    this.name = 'NetworkError';
  }
}

module.exports = {
  PdfxError,
  AuthenticationError,
  RequestError,
  ServerError,
  NetworkError
};

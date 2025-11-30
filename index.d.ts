/**
 * Configuration options for the Pdfx module
 */
export interface PdfxConfig {
    apiKey?: string;
    baseUrl?: string;
}

/**
 * Parameters for PDF generation
 */
export interface GeneratePdfParams {
    templateUuid: string;
    data?: Record<string, any>;
}

/**
 * Base error class for all Pdfx errors
 */
export class PdfxError extends Error {
    constructor(message: string);
}

/**
 * Raised when authentication fails (invalid API key)
 */
export class AuthenticationError extends PdfxError {
    constructor(message: string);
}

/**
 * Raised when the request is invalid (bad parameters)
 */
export class RequestError extends PdfxError {
    constructor(message: string);
}

/**
 * Raised when the server returns a 5xx error
 */
export class ServerError extends PdfxError {
    constructor(message: string);
}

/**
 * Raised when a network error occurs
 */
export class NetworkError extends PdfxError {
    constructor(message: string);
}

/**
 * Main client class for interacting with the pdfx.fr API
 */
export class Client {
    /**
     * Initialize a new Pdfx client
     */
    constructor(options?: PdfxConfig);

    /**
     * Generate a PDF using a template and data
     */
    generatePdf(params: GeneratePdfParams): Promise<Buffer>;
}

/**
 * Configure the Pdfx module globally
 */
export function configure(options: PdfxConfig): void;

const https = require('https');
const http = require('http');
const { URL } = require('url');
const {
    AuthenticationError,
    RequestError,
    ServerError,
    NetworkError
} = require('./errors');

/**
 * Main client class for interacting with the pdfx.fr API
 */
class Client {
    /**
     * Initialize a new Pdfx client
     * 
     * @param {Object} options - Configuration options
     * @param {string} options.apiKey - Your pdfx.fr API key (optional if configured globally)
     * @param {string} options.baseUrl - The base URL for the API (defaults to https://pdfx.fr)
     */
    constructor(options = {}) {
        const config = require('./config');

        this.apiKey = options.apiKey || config.apiKey;
        this.baseUrl = options.baseUrl || config.baseUrl;

        if (!this.apiKey || this.apiKey.trim() === '') {
            throw new Error('API key is required');
        }
    }

    /**
     * Generate a PDF using a template and data
     * 
     * @param {Object} params - Generation parameters
     * @param {string} params.templateUuid - The UUID of the template to use
     * @param {Object} params.data - The data to interpolate into the template
     * @returns {Promise<Buffer>} The PDF binary data as a Buffer
     * @throws {AuthenticationError} If the API key is invalid
     * @throws {RequestError} If the request parameters are invalid
     * @throws {ServerError} If the server returns an error
     * @throws {NetworkError} If a network error occurs
     * 
     * @example
     * const client = new Client({ apiKey: 'your-api-key' });
     * const pdfData = await client.generatePdf({
     *   templateUuid: 'ea99e8b9-...',
     *   data: { invoice: '001', customer: 'Acme', amount: 1299 }
     * });
     * fs.writeFileSync('invoice.pdf', pdfData);
     */
    async generatePdf({ templateUuid, data = {} }) {
        if (!templateUuid || templateUuid.trim() === '') {
            throw new Error('templateUuid is required');
        }

        const payload = {
            template_uuid: templateUuid,
            data: data
        };

        return this._makeRequest(payload);
    }

    /**
     * Make an HTTP POST request to the pdfx.fr API
     * 
     * @private
     * @param {Object} payload - The request payload
     * @returns {Promise<Buffer>} The PDF binary data
     */
    async _makeRequest(payload) {
        return new Promise((resolve, reject) => {
            const url = new URL('/v1', this.baseUrl);
            const protocol = url.protocol === 'https:' ? https : http;

            const requestOptions = {
                hostname: url.hostname,
                port: url.port,
                path: url.pathname,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Api-Key': this.apiKey
                },
                timeout: 30000 // 30 seconds timeout
            };

            const req = protocol.request(requestOptions, (res) => {
                const chunks = [];

                res.on('data', (chunk) => {
                    chunks.push(chunk);
                });

                res.on('end', () => {
                    const body = Buffer.concat(chunks);

                    try {
                        this._handleResponse(res.statusCode, body, resolve, reject);
                    } catch (error) {
                        reject(error);
                    }
                });
            });

            req.on('error', (error) => {
                reject(new NetworkError(`Network error: ${error.message}`));
            });

            req.on('timeout', () => {
                req.destroy();
                reject(new NetworkError('Request timeout'));
            });

            req.write(JSON.stringify(payload));
            req.end();
        });
    }

    /**
     * Handle the HTTP response
     * 
     * @private
     * @param {number} statusCode - The HTTP status code
     * @param {Buffer} body - The response body
     * @param {Function} resolve - Promise resolve function
     * @param {Function} reject - Promise reject function
     */
    _handleResponse(statusCode, body, resolve, reject) {
        switch (statusCode) {
            case 200:
                resolve(body);
                break;
            case 401:
                reject(new AuthenticationError('Invalid API key'));
                break;
            case 400:
                const errorMessage = this._extractErrorMessage(body);
                reject(new RequestError(`Bad request: ${errorMessage}`));
                break;
            case 500:
            case 501:
            case 502:
            case 503:
            case 504:
                reject(new ServerError(`Server error: ${statusCode}`));
                break;
            default:
                reject(new Error(`Unexpected response: ${statusCode}`));
        }
    }

    /**
     * Extract error message from response body
     * 
     * @private
     * @param {Buffer} body - The response body
     * @returns {string} The error message
     */
    _extractErrorMessage(body) {
        try {
            const parsed = JSON.parse(body.toString());
            return parsed.error || body.toString();
        } catch (e) {
            return body.toString();
        }
    }
}

module.exports = Client;

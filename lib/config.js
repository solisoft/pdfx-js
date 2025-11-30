/**
 * Global configuration for the Pdfx module
 */
const config = {
    apiKey: null,
    baseUrl: 'https://pdfx.fr'
};

/**
 * Configure the Pdfx module
 * 
 * @param {Object} options - Configuration options
 * @param {string} options.apiKey - Your pdfx.fr API key
 * @param {string} options.baseUrl - The base URL for the API (defaults to https://pdfx.fr)
 * 
 * @example
 * const pdfx = require('@solisoft/pdfx');
 * 
 * pdfx.configure({
 *   apiKey: 'your-api-key-here',
 *   baseUrl: 'https://pdfx.fr'
 * });
 */
function configure(options = {}) {
    if (options.apiKey !== undefined) {
        config.apiKey = options.apiKey;
    }
    if (options.baseUrl !== undefined) {
        config.baseUrl = options.baseUrl;
    }
}

module.exports = config;
module.exports.configure = configure;

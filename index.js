const Client = require('./lib/client');
const { configure } = require('./lib/config');
const {
    PdfxError,
    AuthenticationError,
    RequestError,
    ServerError,
    NetworkError
} = require('./lib/errors');

/**
 * Pdfx module - A Node.js wrapper for the pdfx.fr API
 * 
 * @example
 * const pdfx = require('@solisoft/pdfx');
 * 
 * // Configure globally
 * pdfx.configure({
 *   apiKey: 'your-api-key'
 * });
 * 
 * // Create a client
 * const client = new pdfx.Client();
 * 
 * // Generate a PDF
 * const pdfData = await client.generatePdf({
 *   templateUuid: 'ea99e8b9-1234-5678-90ab-cdef12345678',
 *   data: {
 *     invoice: '001',
 *     customer: 'Acme Corp',
 *     amount: 1299
 *   }
 * });
 * 
 * // Save to file
 * fs.writeFileSync('invoice.pdf', pdfData);
 */
module.exports = {
    Client,
    configure,
    PdfxError,
    AuthenticationError,
    RequestError,
    ServerError,
    NetworkError
};

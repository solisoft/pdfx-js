const pdfx = require('./index');
const fs = require('fs');

// Example 1: Using global configuration
async function example1() {
    console.log('Example 1: Using global configuration');

    pdfx.configure({
        apiKey: process.env.PDFX_API_KEY
    });

    const client = new pdfx.Client();

    try {
        const pdfData = await client.generatePdf({
            templateUuid: '9ea01428-3628-4083-8cad-081572ac2758',
            data: {
                invoice: {
                    number: "#12345",
                    created_at: "Nov 28th, 2025",
                    due_date: "Dec 28th, 2025",
                    due_amount: "$600"
                },
                infos: {
                    text: "lorem ipsum"
                },
                company: {
                    name: "PDFx",
                    address: "1 Rue de champs Elysées",
                    zipcode: "75000",
                    city: "PARIS",
                    country: "France",
                    phone: "+033 612348032"
                },
                customer: {
                    company: "John Doe",
                    address: "123 Main St, Anytown, USA",
                    zipcode: "12345",
                    city: "NYC",
                    country: "USA",
                    phone: "+001 1234567890"
                },
                items: [
                    {
                        name: "Item 1",
                        amount: 100,
                        total_amount: 100,
                        qty: 1
                    },
                    {
                        name: "Item 2",
                        amount: 200,
                        total_amount: 400,
                        qty: 2
                    }
                ],
                total: {
                    amount: 500,
                    vat: "100",
                    due_amount: 600
                }
            }
        });

        fs.writeFileSync('invoice.pdf', pdfData);
        console.log('✓ PDF generated successfully: invoice.pdf\n');
    } catch (error) {
        console.error('✗ Error:', error.message, '\n');
    }
}

// Example 2: Using client-specific API key
async function example2() {
    console.log('Example 2: Using client-specific API key');

    const client = new pdfx.Client({
        apiKey: process.env.PDFX_API_KEY
    });

    try {
        const pdfData = await client.generatePdf({
            templateUuid: 'ea99e8b9-1234-5678-90ab-cdef12345678',
            data: {
                invoice: '002',
                customer: 'Beta Inc',
                amount: 2500
            }
        });

        fs.writeFileSync('invoice2.pdf', pdfData);
        console.log('✓ PDF generated successfully: invoice2.pdf\n');
    } catch (error) {
        console.error('✗ Error:', error.message, '\n');
    }
}

// Example 3: Error handling
async function example3() {
    console.log('Example 3: Error handling');

    const client = new pdfx.Client({
        apiKey: 'invalid-key'
    });

    try {
        const pdfData = await client.generatePdf({
            templateUuid: 'ea99e8b9-1234-5678-90ab-cdef12345678',
            data: { invoice: '003' }
        });

        fs.writeFileSync('output.pdf', pdfData);
    } catch (error) {
        if (error instanceof pdfx.AuthenticationError) {
            console.error('✗ Invalid API key:', error.message);
        } else if (error instanceof pdfx.RequestError) {
            console.error('✗ Bad request:', error.message);
        } else if (error instanceof pdfx.ServerError) {
            console.error('✗ Server error:', error.message);
        } else if (error instanceof pdfx.NetworkError) {
            console.error('✗ Network error:', error.message);
        } else {
            console.error('✗ Unexpected error:', error.message);
        }
        console.log();
    }
}

// Run examples
async function runExamples() {
    console.log('=== Pdfx Node.js Module Examples ===\n');

    if (!process.env.PDFX_API_KEY) {
        console.log('Error: PDFX_API_KEY environment variable is not set.');
        console.log('Please set it with: export PDFX_API_KEY="your-api-key"\n');
        return;
    }

    await example1();
    // await example2();
    // await example3();
}

runExamples();

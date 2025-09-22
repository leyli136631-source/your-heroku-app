const express = require('express');
const app = express();
const port = 3000;

// Define the endpoint
app.get('/info', (req, res) => {
    // Get query parameters
    const key = req.query.key;
    const type = req.query.type;
    const term = req.query.term;

    // Process the request and return a response (can be customized)
    if (key && type && term) {
        res.json({
            message: `You requested information for key=${key}, type=${type}, term=${term}`,
            status: 'success'
        });
    } else {
        res.status(400).json({
            message: 'Missing required parameters: key, type, and term.',
            status: 'error'
        });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

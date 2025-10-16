const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// API endpoint
app.get('/api/message', (req, res) => {
    res.json({ message: 'Hello from the backend!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

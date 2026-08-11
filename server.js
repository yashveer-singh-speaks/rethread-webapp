require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const analyzeHandler = require('./api/analyze-image');

const app = express();
const PORT = process.env.PORT || 8123;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Serve the static frontend application
app.use(express.static(path.join(__dirname, 'public_html')));

// API Route for NVIDIA Nemotron-Nano 12B VL Integration
app.post('/api/analyze-image', (req, res) => analyzeHandler(req, res));

// Fallback to index.html for SPA routing
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public_html', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Re Thread Server is running at http://localhost:${PORT}`);
    console.log('Static files served from /public_html');
    console.log('NVIDIA API integration ready at /api/analyze-image');
});

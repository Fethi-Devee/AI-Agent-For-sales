// src/server.js
import http from 'http';
import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 3500;

// Start server
const server = http.createServer(app);

// Connect to DB then start server
// connectDB().then(() => {
//     server.listen(PORT, () => {
//         console.log(`🚀 Server running on http://localhost:${PORT}`);
//     });
// });
server.listen(PORT, () => {
    console.log(`🚀 Server running (DB skipped) on http://localhost:${PORT}`);
})
// Graceful shutdown handling
function shutdown() {
    console.log('⚠️  Shutting down...');
    server.close(() => {
        console.log('🔥 HTTP server closed.');
        process.exit(0);
    });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

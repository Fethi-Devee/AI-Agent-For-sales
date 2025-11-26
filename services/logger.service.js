// 📁 src/services/logger.service.js
import fs from "fs";
import path from "path";

const logFile = path.join(process.cwd(), "logs/app.log");

function log(level, message, meta = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = { timestamp, level, message, meta };
    console.log(JSON.stringify(logEntry));
    
    // save to file
    fs.appendFile(logFile, JSON.stringify(logEntry) + "\n", err => {
        if (err) console.error("Failed to write log:", err);
    });
}

export default {
    info: (msg, meta) => log("INFO", msg, meta),
    warn: (msg, meta) => log("WARN", msg, meta),
    error: (msg, meta) => log("ERROR", msg, meta)
};

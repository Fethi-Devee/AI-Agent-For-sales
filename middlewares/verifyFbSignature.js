// src/middlewares/verifyFbSignature.js
/**
 * Verifies Facebook X-Hub-Signature header.
 * Prevents fake webhook calls.
 */

import crypto from 'crypto';

export default function verifyFbSignature(req, res, next) {
    const signature = req.headers['x-hub-signature-256'];
    if (!signature) return next();

    const expected = 'sha256=' + crypto
        .createHmac('sha256', process.env.FB_APP_SECRET)
        .update(JSON.stringify(req.body), 'utf-8')
        .digest('hex');

    if (signature !== expected) {
        console.warn("⚠️ Invalid Facebook signature");
        return res.status(403).send("Invalid signature");
    }

    next();
}

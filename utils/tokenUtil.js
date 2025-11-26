// src/utils/tokenUtil.js
/**
 * Token helpers for generating auth tokens or FB state params.
 */

import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export function generateState() {
    return crypto.randomBytes(16).toString('hex');
}

export function signToken(id) {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "7d"
    });
}

export function verifyToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET);
}

export default { generateState, signToken, verifyToken };

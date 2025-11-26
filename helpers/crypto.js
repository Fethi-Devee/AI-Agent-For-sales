// src/helpers/crypto.js
/**
 * Crypto helper for hashing, comparing, generating random tokens.
 */

import crypto from 'crypto';

export function randomToken(size = 32) {
    return crypto.randomBytes(size).toString('hex');
}

export default { randomToken };

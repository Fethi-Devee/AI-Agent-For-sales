// src/helpers/validator.js
/**
 * Simple validator helper.
 * Later you can extend with "zod" or "joi".
 */

export function required(value, name) {
    if (!value || value === '') {
        throw new Error(`${name} is required`);
    }
}

export default { required };

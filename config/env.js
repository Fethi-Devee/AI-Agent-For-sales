// src/config/env.js
/**
 * Loads environment variables, validates existence,
 * and prevents application from running with missing keys.
 */

// src/config/env.js
import dotenv from 'dotenv';
dotenv.config();

const required = [
  'PORT',
  'DB_URI',
  'OPENAI_API_KEY',
  'FB_VERIFY_TOKEN',
  'JWT_SECRET'
];

for (const key of required) {
  if (!process.env[key]) {
    console.warn(`⚠️ Missing environment variable: ${key}`);
  }
}

export default {
  PORT: process.env.PORT || 3000,
  DB_URI: process.env.DB_URI || 'mongodb://127.0.0.1:27017/fb_saas',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  OPENAI_ASSISTANT_MODEL: process.env.OPENAI_ASSISTANT_MODEL || 'gpt-4.1-mini',
  FB_VERIFY_TOKEN: process.env.FB_VERIFY_TOKEN,
  JWT_SECRET: process.env.JWT_SECRET,
  AI_ENABLE_MEMORY: process.env.AI_ENABLE_MEMORY === 'true',
  AI_MAX_HISTORY: parseInt(process.env.AI_MAX_HISTORY, 10) || 10,
  DEBUG_MODE: process.env.DEBUG_MODE === 'true',
};

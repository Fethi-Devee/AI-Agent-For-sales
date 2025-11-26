import OpenAI from "openai";
import logger from "../config/logger.js";
import dotenv from 'dotenv';

dotenv.config()
if (!process.env.OPENAI_API_KEY) {
  throw new Error("❌ OPENAI_API_KEY is missing! Check your .env file.");
}

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const generateAIResponse = async ({ systemPrompt, messages }) => {
  try {
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_ASSISTANT_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages
      ],
      temperature: 0.4,
    });

    return response.choices?.[0]?.message?.content?.trim() || "";
  } catch (err) {
    logger.error("OpenAI API Error →", err.message);
    throw new Error("AI_RESPONSE_FAILED");
  }
};

import Page from '../models/Page.js';
import Message from '../models/Message.js';
import facebookAPI from '../integrations/facebook.api.js';
import { appendOrderToSheet } from "./googleSheets.service.js";
import { askAI } from "./ai.service.js";
import logger from "./logger.service.js";

const RATE_LIMIT = 5; // messages per user per minute
const userRateMap = new Map();

function isRateLimited(userId) {
    const now = Date.now();
    const userData = userRateMap.get(userId) || { count: 0, timestamp: now };
    
    if (now - userData.timestamp > 60000) {
        // reset per minute
        userRateMap.set(userId, { count: 1, timestamp: now });
        return false;
    } else {
        if (userData.count >= RATE_LIMIT) return true;
        userRateMap.set(userId, { count: userData.count + 1, timestamp: userData.timestamp });
        return false;
    }
}

async function handleIncomingMessage(event) {
    const sender = event.sender.id;
    const pageId = event.recipient.id;
    const text = event.message?.text?.trim();
    
    if (!text) {
        logger.warn("Empty message ignored", { sender, pageId });
        return;
    }

    if (isRateLimited(sender)) {
        logger.warn("Rate limit exceeded", { sender, pageId });
        await facebookAPI.sendMessage(pageId, sender, "⚠️ كثرة الرسائل، استنى لحظة.");
        return;
    }

    try {
        const page = await Page.findOne({ pageId });
        if (!page) {
            logger.error("Page not found", { pageId, sender });
            return;
        }

        // Save user message
        await Message.create({ pageId, userId: sender, role: "user", content: text });
        logger.info("User message saved", { sender, pageId });

        const botReply = await askAI(page, sender, text);

        // Save AI reply
        await Message.create({ pageId, userId: sender, role: "assistant", content: botReply });
        logger.info("AI reply saved", { sender, pageId });

        // Process orders
        if (botReply.includes("COMMAND:CREATE_ORDER")) {
            try {
                const jsonPart = botReply.match(/\{([\s\S]*?)\}/);
                if (jsonPart) {
                    const orderData = JSON.parse(jsonPart[0]);
                    await appendOrderToSheet(orderData);
                    logger.info("Order added to Google Sheets", orderData);
                }
            } catch (err) {
                logger.error("Failed to parse AI order JSON", { err: err.message });
            }
        }

        await facebookAPI.sendMessage(page.accessToken, sender, botReply);

    } catch (err) {
        logger.error("Error in message handler", { err: err.message, sender, pageId });
    }
}

export default { handleIncomingMessage };

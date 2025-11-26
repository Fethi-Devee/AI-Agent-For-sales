import Message from "../models/Message.js";
import env from "../config/env.js";

const MAX_HISTORY = parseInt(env.AI_MAX_HISTORY, 10) || 10;

/**
 * Get last N messages for a user (trimmed)
 */
export const getSessionHistory = async (pageId, userId) => {
  const messages = await Message.find({ pageId, userId })
    .sort({ createdAt: -1 })
    .limit(MAX_HISTORY)
    .lean();

  // reverse to be oldest -> newest
  return messages.reverse().map(m => ({
    role: m.role,
    content: m.content
  }));
};

/**
 * Save message and trim old messages if necessary
 */
export const saveMessage = async (pageId, userId, role, content) => {
  try {
    // Save the new message
    await Message.create({ pageId, userId, role, content });

    // Count total messages
    const total = await Message.countDocuments({ pageId, userId });
    if (total > MAX_HISTORY) {
      // Delete the oldest messages exceeding MAX_HISTORY
      const toDelete = await Message.find({ pageId, userId })
        .sort({ createdAt: 1 }) // oldest first
        .limit(total - MAX_HISTORY);

      const ids = toDelete.map(m => m._id);
      await Message.deleteMany({ _id: { $in: ids } });
      console.log(`Trimmed ${ids.length} old messages for user ${userId}`);
    }
  } catch (err) {
    console.error("Failed to save/trim message:", err);
  }
};

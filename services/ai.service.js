import { generateAIResponse } from "../integrations/openai.api.js";
import { getSessionHistory, saveMessage } from "./session.service.js";
import { buildPrompt } from "./promptBuilder.js";
import { appendOrderToSheet } from "./googleSheets.service.js";

export const askAI = async (page, userId, userMessage) => {
  try {
    // 1) Save customer's message with safe trimming
    await saveMessage(page._id, userId, "user", userMessage);

    // 2) Fetch last messages for context (memory)
    const history = await getSessionHistory(page._id, userId);

    // 3) Build system prompt dynamically from page + context
    const systemPrompt = await buildPrompt(page, userId);

    // 4) Generate AI response
    let aiReply = "";
    try {
      aiReply = await generateAIResponse({
        systemPrompt,
        messages: [
          ...history,                // previous conversation
          { role: "user", content: userMessage } // latest user message
        ],
      });
    } catch (err) {
      console.error("❌ OpenAI generateAIResponse failed:", err);
      aiReply = "عذراً، حصل خطأ تقني. نرجع نجاوبك بعد لحظات.";
    }

    // 5) Save AI reply
    await saveMessage(page._id, userId, "assistant", aiReply);

    // 6) Detect & process order command
    if (aiReply.includes("COMMAND:CREATE_ORDER")) {
      try {
        const jsonMatch = aiReply.match(/\{[\s\S]*?\}/);
        if (jsonMatch) {
          const orderData = JSON.parse(jsonMatch[0]);
          await appendOrderToSheet(orderData);
        }
      } catch (err) {
        console.error("❌ Failed to parse AI order JSON:", err);
      }
    }

    return aiReply;
  } catch (err) {
    console.error("❌ askAI service failed:", err);
    return "عذراً، حدث خطأ داخلي. حاول مرة أخرى لاحقاً.";
  }
};

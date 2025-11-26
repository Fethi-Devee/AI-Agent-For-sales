import messageService from "./message.service.js";

async function processEvent(body) {
    if (body.object !== "page") {
        console.warn("⚠️ Received non-page webhook event.");
        return;
    }

    for (const entry of body.entry) {
        const messaging = entry.messaging || [];

        for (const event of messaging) {
            try {
                // Handle messages
                if (event.message?.text) {
                    await messageService.handleIncomingMessage(event);
                }

                // Handle postbacks
                if (event.postback) {
                    console.log("📩 Postback received:", event.postback);
                }

                // Handle attachments
                if (event.message?.attachments) {
                    console.log("📎 User sent attachment");
                }

            } catch (err) {
                console.error("❌ Error processing event:", err);
                // Continue loop, do not stop processing
            }
        }
    }
}

export default { processEvent };

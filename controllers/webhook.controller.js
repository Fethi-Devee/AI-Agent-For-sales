import webhookService from "../services/webhook.service.js";

export const verifyWebhook = (req, res) => {
    try {
        const VERIFY_TOKEN = process.env.FB_VERIFY_TOKEN;

        const mode = req.query["hub.mode"];
        const token = req.query["hub.verify_token"];
        const challenge = req.query["hub.challenge"];

        if (mode === "subscribe" && token === VERIFY_TOKEN) {
            console.log("⭐ Webhook verified successfully");
            return res.status(200).send(challenge);
        }

        console.warn("❌ Webhook verification failed");
        return res.sendStatus(403);

    } catch (err) {
        console.error("❌ Webhook verification error:", err);
        return res.sendStatus(500);
    }
};

export  const handleWebhook = async (req, res) => {
    try {
        await webhookService.processEvent(req.body);
        return res.sendStatus(200); // MUST return OK
    } catch (err) {
        console.error("❌ Webhook handler error:", err);

        // Do NOT return 500 — FB will retry!
        return res.sendStatus(200);
    }
};


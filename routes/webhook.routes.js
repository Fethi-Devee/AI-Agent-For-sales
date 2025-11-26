import express from "express";
import {verifyWebhook, handleWebhook} from "../controllers/webhook.controller.js";

const router = express.Router();

// Facebook Webhook Verification (GET)
router.get("/", verifyWebhook);

// Facebook Webhook Event Receiver (POST)
router.post("/", handleWebhook);

export default router;

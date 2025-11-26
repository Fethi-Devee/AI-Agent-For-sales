// src/routes/index.js
import { Router } from 'express';

import webhookRoutes from "./webhook.routes.js";
import authRoutes from './auth.routes.js';
import fbRoutes from './fb.routes.js';
// import botRoutes from './bot.routes.js';

const router = Router();

router.get('/health', (req, res) => {
    res.json({
        status: "ok",
        uptime: process.uptime(),
        timestamp: Date.now(),
        message: "API is running"
    });
});

// Main routes
router.use('/auth', authRoutes);
router.use('/fb', fbRoutes);

router.use("/webhook", webhookRoutes);


export default router;

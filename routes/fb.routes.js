// src/routes/fb.routes.js
import { Router } from 'express';
import fbController from '../controllers/fb.controller.js';
import asyncHandler from '../helpers/asyncHandler.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = Router();

// Start OAuth login
router.get('/login', authMiddleware, asyncHandler(fbController.startLogin));

// OAuth callback
router.get('/callback', asyncHandler(fbController.handleCallback));

// List pages of authenticated user
router.get('/pages', authMiddleware, asyncHandler(fbController.listPages));

// Connect a page
router.post('/pages/connect', authMiddleware, asyncHandler(fbController.connectPage));

export default router;

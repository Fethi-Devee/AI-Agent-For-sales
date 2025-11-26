// src/routes/auth.routes.js
import { Router } from 'express';
import authController from '../controllers/auth.controller.js';
import asyncHandler from '../helpers/asyncHandler.js';

const router = Router();

// Public routes
router.post('/register', asyncHandler(authController.register));
router.post('/login', asyncHandler(authController.login));

export default router;

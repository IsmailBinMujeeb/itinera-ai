import express from 'express';
import {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    me,
} from '../controllers/user.controller.js';
import { registerSchema, loginSchema } from '../schema/user.schema.js';
import asyncHandler from '../utils/asyncHandler.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import zodMiddleware from '../middlewares/zod.middleware.js';

const router = express.Router();

router.post('/register', zodMiddleware(registerSchema), asyncHandler(registerUser));
router.post('/login', zodMiddleware(loginSchema), asyncHandler(loginUser));
router.post('/logout', asyncHandler(logoutUser));
router.post('/refresh', asyncHandler(refreshAccessToken));
router.get('/me', authMiddleware, asyncHandler(me));
export default router;

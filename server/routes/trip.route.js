import express from 'express';
import { createTrip, getAllTrips, getTripById } from '../controllers/trip.controller.js';
import asyncHandler from '../utils/asyncHandler.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import upload from '../middlewares/multer.middleware.js';

const router = express.Router();

router.post('/trip', authMiddleware, upload.array('files', 10), asyncHandler(createTrip));
router.get('/trips', authMiddleware, asyncHandler(getAllTrips));
router.get('/trip/:tripId', authMiddleware, asyncHandler(getTripById));

export default router;

import documentModel from '../models/document.model.js';
import tripModel from '../models/trip.model.js';
import ApiResponse from '../utils/apiResponse.js';
import { processdocument } from '../utils/documents.js';
import fs from 'fs';
import { invoke } from '../configs/ai.js';
import axios from 'axios';
import env from '../configs/env.js';
import mongoose from 'mongoose';

export const createTrip = async (req, res) => {
    const { _id } = req.user;

    if (!req.files || req.files.length === 0) {
        return res.status(400).json(new ApiResponse(400, 'No files uploaded'));
    }

    const docs = await Promise.all(
        req.files.map(async (file) => {
            const data = await processdocument(file);

            return {
                docs_url: data.url,
                details: data.details,
                docs_type: data.docs_type,
            };
        })
    );

    const trip = await tripModel.create({
        user_id: _id,
    });

    const createdDocs = await documentModel.insertMany(
        docs.map((doc) => ({ ...doc, trip_id: trip._id }))
    );

    const result = await invoke(docs.map((doc) => doc.details).join('\n'));

    const response = await axios.get('https://api.unsplash.com/photos/random', {
        params: { query: result.destination, orientation: 'landscape' },
        headers: {
            Authorization: `Client-ID ${env.UNSPLASH_ACCESS_TOKEN}`,
        },
    });

    Object.assign(trip, {
        title: result.title,
        description: result.description,
        destination: result.destination,
        image: response.data.urls.regular,
        start_date: result.start_date,
        end_date: result.end_date,
        flights: result.flights,
        hotel: result.hotel,
        daily_plans: result.daily_plans,
    });
    await trip.save();

    res.status(201).json(new ApiResponse(201, 'Trip created successfully', { trip, createdDocs }));

    req.files.forEach(async (file) => {
        await fs.promises.unlink(file.path);
    });
};

export const getAllTrips = async (req, res) => {
    const { _id } = req.user;

    const trips = await tripModel.find({ user_id: _id });

    res.status(200).json(new ApiResponse(200, 'Trips retrieved successfully', trips));
};

export const getTripById = async (req, res) => {
    const { _id } = req.user;
    const { tripId } = req.params;

    const [trip] = await tripModel.aggregate([
        {
            $match: {
                $and: [
                    { _id: new mongoose.Types.ObjectId(tripId) },
                    { user_id: new mongoose.Types.ObjectId(_id) },
                ],
            },
        },
        {
            $lookup: {
                from: 'documents',
                localField: '_id',
                foreignField: 'trip_id',
                as: 'documents',
            },
        },
    ]);

    if (!trip) {
        return res.status(404).json(new ApiResponse(404, 'Trip not found'));
    }

    res.status(200).json(new ApiResponse(200, 'Trip retrieved successfully', trip));
};

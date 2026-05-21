import mongoose from 'mongoose';

const flightSchema = new mongoose.Schema({
    from: {
        type: String,
        required: true,
    },
    to: {
        type: String,
        required: true,
    },
    time: {
        type: Date,
        required: true,
    },
});

const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
});

const dailyPlanSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true,
    },
    activities: {
        type: String,
        required: true,
    },
});

const tripSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        destination: {
            type: String,
            required: true,
        },

        start_date: {
            type: Date,
            required: true,
        },
        end_date: {
            type: Date,
            required: true,
        },
        flights: [flightSchema],
        hotel: hotelSchema,
        daily_plans: [dailyPlanSchema],
    },
    { timestamps: true }
);

export default mongoose.model('Trip', tripSchema);

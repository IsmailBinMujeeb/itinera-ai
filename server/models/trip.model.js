import mongoose from 'mongoose';

const flightSchema = new mongoose.Schema({
    from: {
        type: String,
        default: null,
    },
    to: {
        type: String,
        default: null,
    },
    time: {
        type: Date,
        default: null,
    },
});

const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        default: null,
    },
    address: {
        type: String,
        default: null,
    },
});

const dailyPlanSchema = new mongoose.Schema({
    date: {
        type: Date,
        default: null,
    },
    activities: {
        type: String,
        default: null,
    },
});

const tripSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            default: null,
        },
        description: {
            type: String,
            default: null,
        },
        image: {
            type: String,
            default: null,
        },
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        is_processing: {
            type: Boolean,
            default: true,
        },
        destination: {
            type: String,
            default: null,
        },

        start_date: {
            type: Date,
            default: null,
        },
        end_date: {
            type: Date,
            default: null,
        },
        flights: {
            type: [flightSchema],
            default: [],
        },
        hotel: {
            type: hotelSchema,
            default: null,
        },
        daily_plans: {
            type: [dailyPlanSchema],
            default: [],
        },
    },
    { timestamps: true }
);

export default mongoose.model('Trip', tripSchema);

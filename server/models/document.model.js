import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
    {
        docs_url: {
            type: String,
            required: true,
        },
        details: {
            type: String,
            default: '',
        },
        docs_type: {
            type: String,
            enum: ['pdf', 'jpg', 'png', 'webp', 'jpeg', 'unknown'],
            default: 'unknown',
        },
        trip_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Trip',
            required: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model('Document', documentSchema);

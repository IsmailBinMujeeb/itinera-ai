import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
    {
        docs_url: {
            type: String,
            required: true,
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

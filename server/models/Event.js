import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    capacity: {
        type: Number,
        required: true, min: 1
    },

    attendees: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ],

    eventId: {
        type: String,
        required: true,
        unique: true,
    }

}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
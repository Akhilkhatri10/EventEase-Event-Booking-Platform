import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },

    eventTitle: {
        type: String
        // Optional: Useful snapshot if you want to keep event name after it's deleted
    },

    eventDate: {
        type: Date
        // Optional: Same reason as above
    },

    seats: {
        type: Number,
        default: 1,
        min: [1, 'At least 1 seat must be booked']
    },

    status: {
        type: String,
        enum: ['confirmed', 'cancelled'],
        default: 'confirmed'
    }

}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);

import Booking from '../models/Booking.js';
import Event from '../models/Event.js';

export const createBooking = async (req, res) => {
    try {
        const { eventId, seats } = req.body;

        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        const existingBookings = await Booking.find({ user: req.user._id, event: eventId });
        const totalSeats = existingBookings.reduce((acc, b) => acc + b.seats, 0);

        if (totalSeats + seats > 2) {
            return res.status(400).json({ message: 'Max 2 seats allowed per event' });
        }

        if (event.attendees.length + seats > event.capacity) {
            return res.status(400).json({ message: 'Event full' });
        }

        const booking = await Booking.create({
            user: req.user._id,
            event: eventId,
            seats,
        });

        event.attendees.push(req.user._id);
        await event.save();

        res.status(201).json(booking);

    } catch (err) {
        console.error("Create booking error:", err);
        res.status(500).json({ message: "Something went wrong while booking" });
    }
};





export const getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate("event"); // if event is referenced
        res.status(200).json({ bookings });

    } catch (err) {
        res.status(500).json({ message: "Failed to fetch your bookings" });
    }
};




export const cancelBooking = async (req, res) => {

    try {

        if (!req.params.id) {
            return res.status(400).json({
                message: "Booking ID is required"
            });
        }

        const booking = await Booking.findById(req.params.id).populate('event');

        // Booking not found
        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }


        // Not authorized (booking doesn't belong to this user)
        if (booking.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized to cancel this booking" });
        }

        // Cannot cancel past/ongoing events
        const now = new Date();
        if (new Date(booking.event.date) <= now) {
            return res.status(400).json({ message: 'Cannot cancel past or ongoing event' });
        }

        // Cancel booking
        await Booking.findByIdAndDelete(req.params.id);
        res.status(204).end();

    } catch (err) {
        console.error("Cancel booking error:", err);
        res.status(500).json({
            message: "Something went wrong while cancelling booking"
        });
    }

};

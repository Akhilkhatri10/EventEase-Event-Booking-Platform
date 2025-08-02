import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { bookEvent } from "../redux/bookingSlice";
import { toast } from "sonner"; // or your preferred toast library

const BookingForm = ({ eventId, availableSeats }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);

    const [seats, setSeats] = useState(1);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please login to book an event.");
            return;
        }

        if (seats < 1 || seats > availableSeats) {
            toast.error(`You can book between 1 and ${availableSeats} seats.`);
            return;
        }

        try {
            await dispatch(bookEvent({ eventId, seats }));
            toast.success("Booking confirmed!");
            setSeats(1);
            
        } catch (err) {
            toast.error("Booking failed. Please try again.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md p-4 bg-white shadow rounded">
            <h2 className="text-lg font-semibold mb-4">Book Your Seats</h2>

            <div className="mb-4">
                <label htmlFor="seats" className="block mb-1 text-sm font-medium text-gray-700">
                    Number of Seats
                </label>
                <input
                    type="number"
                    id="seats"
                    value={seats}
                    onChange={(e) => setSeats(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="1"
                    max={availableSeats}
                    required
                />
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-all"
            >
                Book Now
            </button>
        </form>
    );
};

export default BookingForm;

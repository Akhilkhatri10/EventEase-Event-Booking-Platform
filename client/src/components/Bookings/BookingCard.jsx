import React, { useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import { cancelBooking as cancelBookingRedux } from "../redux/bookingSlice";

const BookingCard = ({ booking }) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const handleCancel = async () => {
        if (!booking._id) return;
        try {
            setLoading(true);
            await axios.delete(`http://localhost:5000/api/bookings/${booking._id}`);
            dispatch(cancelBookingRedux(booking._id));
            toast.success("Booking cancelled");

        } catch (err) {
            toast.error(err?.response?.data?.message || "Cancellation failed");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white shadow-md rounded-md p-4 mb-4">
            <h2 className="text-xl font-semibold">{booking.event?.name || "Untitled Event"}</h2>
            <p className="text-sm text-gray-600 mt-1">
                Date: {new Date(booking.event?.date).toLocaleString()}
            </p>
            <p className="text-sm text-gray-500">
                Booked At: {new Date(booking.createdAt).toLocaleString()}
            </p>

            <div className="mt-3 flex items-center justify-between">
                <span
                    className={`text-sm font-medium ${booking.status === "cancelled" ? "text-red-600" : "text-green-600"
                        }`}
                >
                    {booking.status?.toUpperCase() || "CONFIRMED"}
                </span>

                {booking.status !== "cancelled" && (
                    <button
                        onClick={handleCancel}
                        disabled={loading}
                        className={`py-1 px-3 text-sm rounded ${loading
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-red-600 hover:bg-red-700 text-white"
                            }`}
                    >
                        {loading ? "Cancelling..." : "Cancel"}
                    </button>
                )}
            </div>
        </div>
    );
};

export default BookingCard;

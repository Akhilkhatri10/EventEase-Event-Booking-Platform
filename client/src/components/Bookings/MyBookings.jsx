import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {
    setLoading,
    setBookings,
    cancelBooking,
    setBookingError,
} from "../../redux/slices/bookingSlice";
import toast from "react-hot-toast";
import format from "date-fns/format";

const MyBookings = () => {
    const dispatch = useDispatch();
    const { bookings, loading } = useSelector((state) => state.bookings);
    const { user } = useSelector((state) => state.auth);

    const fetchBookings = async () => {
        try {
            dispatch(setLoading(true));
            const { data } = await axios.get("/api/bookings/my", {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            });
            dispatch(setBookings(data.bookings));

        } catch (error) {
            dispatch(setBookingError(error.response?.data?.message || "Error"));
            toast.error("Failed to fetch your bookings");
            
        } finally {
            dispatch(setLoading(false));
        }
    };

    const handleCancel = async (bookingId, eventDate) => {
        const now = new Date();
        const eventDateTime = new Date(eventDate);

        if (eventDateTime <= now) {
            toast.error("Cannot cancel a past or ongoing event.");
            return;
        }

        try {
            dispatch(setLoading(true));
            await axios.delete(`/api/bookings/${bookingId}`, {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            });
            dispatch(cancelBooking(bookingId));
            toast.success("Booking cancelled!");

        } catch (error) {
            toast.error("Failed to cancel booking.");

        } finally {
            dispatch(setLoading(false));
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    return (
        <div className="max-w-3xl mx-auto mt-10 px-4">
            <h2 className="text-2xl font-bold mb-6">🎟️ My Bookings</h2>

            {loading ? (
                <p className="text-center">Loading...</p>
            ) : bookings.length === 0 ? (
                <p className="text-center">No bookings yet. Go grab a seat!</p>
            ) : (
                <ul className="space-y-4">
                    {bookings.map((booking) => (
                        <li
                            key={booking._id}
                            className="border border-gray-300 rounded p-4 shadow-sm"
                        >
                            <h3 className="text-lg font-semibold">
                                {booking.eventTitle}
                            </h3>
                            <p>
                                Date:{" "}
                                <span className="font-medium">
                                    {format(new Date(booking.eventDate), "dd-MMM-yyyy")}
                                </span>
                            </p>
                            <p>Seats Booked: {booking.seats}</p>
                            <p>Status: ✅ Confirmed</p>

                            <button
                                onClick={() => handleCancel(booking._id, booking.eventDate)}
                                className="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                            >
                                Cancel Booking
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default MyBookings;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import axios from "axios";

import AttendeesList from "../admin/AttendeesList";
import { addBooking, cancelBooking as cancelBookingRedux  } from "../../redux/slices/bookingSlice";

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingId, setBookingId] = useState(null);

    const user = useSelector((state) => state.auth.user);
    const bookings = useSelector((state) => state.bookings.bookings);
    const isAdmin = user?.role === "admin";


    useEffect(() => {
        const getEvent = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/events/${id}`);
                setEvent(data);
            } catch (err) {
                toast.error(err?.response?.data?.message || "Failed to fetch event");
                navigate("/events");
            } finally {
                setLoading(false);
            }
        };
        getEvent();
    }, [id, navigate]);

    useEffect(() => {
        if (bookings.length > 0 && event) {
            const found = bookings.find((b) => b.event === id || b.event._id === id);
            if (found) setBookingId(found._id);
        }
    }, [bookings, event, id]);

    const handleBooking = async () => {
        try {
            const { data } = await axios.post(`http://localhost:5000/api/bookings`, {
                eventId: id,
            });
            dispatch(addBooking(data));
            setBookingId(data._id);
            toast.success("Booking successful");
        } catch (err) {
            toast.error(err?.response?.data?.message || "Booking failed");
        }
    };

    const handleCancel = async () => {
        try {
            await axios.delete(`http://localhost:5000/api/bookings/${bookingId}`);
            dispatch(cancelBookingRedux(bookingId));
            setBookingId(null);
            toast.success("Booking cancelled");
        } catch (err) {
            toast.error(err?.response?.data?.message || "Cancel failed");
        }
    };

    if (loading) return <p className="text-center mt-10">Loading event...</p>;
    if (!event) return <p className="text-center mt-10">Event not found</p>;

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-md mt-6">
            <h1 className="text-3xl font-bold mb-4">{event.name}</h1>
            <p className="text-gray-700 mb-3">{event.description}</p>
            <p className="text-sm text-gray-600 mb-1">
                Date: {new Date(event.date).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 mb-5">
                Booked Seats: {event.bookedSeats ?? 0} / {event.totalSeats}
            </p>

            {bookingId ? (
                <button
                    onClick={handleCancel}
                    className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded"
                >
                    Cancel Booking
                </button>
            ) : (
                <button
                    onClick={handleBooking}
                    className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded"
                >
                    Book Now
                </button>
            )}


            {isAdmin && (
                <div className="mt-10">
                    <h2 className="text-xl font-semibold mb-2">Attendees</h2>
                    <AttendeesList attendees={event.attendees || []} />
                </div>
            )}

        </div>
    );
};

export default EventDetail;

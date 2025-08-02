import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { fetchEvents } from "../redux/slices/eventSlice";
import { Link } from "react-router-dom";

const LandingPage = () => {
    const dispatch = useDispatch();
    const { events, loading } = useSelector((state) => state.events);

    // useEffect(() => {
    //     dispatch(fetchEvents());
    // }, [dispatch]);

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-blue-600 text-white py-20 text-center">
                <h1 className="text-4xl font-bold mb-4">Welcome to EventEase</h1>

                <p className="text-lg mb-6">Discover and register for exciting events near you.</p>

                <Link
                    to="/login"
                    className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-100 transition"
                >
                    Get Started
                </Link>
            </section>

            {/* Upcoming Events */}
            <section className="py-10 px-6 max-w-5xl mx-auto">
                <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>

                {loading ? (
                    <p>Loading events...</p>
                ) : events.length === 0 ? (
                    <p>No upcoming events right now.</p>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {events.map((event) => (
                            <div key={event._id} className="border rounded-lg p-4 shadow hover:shadow-md transition">
                                <h3 className="text-xl font-semibold mb-2">{event.title}</h3>

                                <p className="text-gray-600 mb-2">{event.description}</p>

                                <p className="text-sm text-gray-500">
                                    {new Date(event.date).toLocaleDateString()} at {event.location}
                                </p>

                                <Link
                                    to={`/event/${event._id}`}
                                    className="mt-4 inline-block text-blue-600 hover:underline"
                                >
                                    View Details
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default LandingPage;

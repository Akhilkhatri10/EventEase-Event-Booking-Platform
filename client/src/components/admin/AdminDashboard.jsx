import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { fetchEvents } from "../../redux/slices/eventSlice";
import { Link } from "react-router-dom";
import EventTable from "../Event/EventTable";
import Loader from "../../common/Loader";

const AdminDashboard = () => {
    const dispatch = useDispatch();
    const { events, loading, error } = useSelector((state) => state.events);

    // useEffect(() => {
    //     dispatch(fetchEvents());
    // }, [dispatch]);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

            <div className="flex flex-wrap gap-4 mb-6">
                <Link
                    to="/admin/create-event"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                    + Create New Event
                </Link>
            </div>

            <section>
                <h2 className="text-xl font-semibold mb-4">All Events</h2>

                {loading && <Loader text="Fetching events..." />}

                {error && (
                    <p className="text-red-600">
                        Failed to load events: {error}
                    </p>
                )}

                {!loading && !error && (
                    <>
                        {events.length > 0 ? (
                            <EventTable events={events} />
                        ) : (
                            <p>No events found.</p>
                        )}
                    </>
                )}
            </section>
        </div>
    );
};

export default AdminDashboard;

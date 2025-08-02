import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setEvents, setError } from "../../redux/slices/eventSlice";
import axios from "axios";
import EventCard from "./EventCard";

const EventList = () => {
    const dispatch = useDispatch();
    const { events, loading } = useSelector((state) => state.events);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                dispatch(setLoading(true));
                const { data } = await axios.get("/api/events");
                dispatch(setEvents(data.events));

            } catch (err) {
                dispatch(setError(err.message || "Something went wrong"));

            } finally {
                dispatch(setLoading(false));
            }
        };

        fetchEvents();
    }, [dispatch]);

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Upcoming Events</h2>

            {
                loading ? (
                    <p className="text-gray-500">Loading events...</p>
                ) : events.length === 0 ? (
                    <p className="text-gray-600">No events found.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {events.map((event) => (
                            <EventCard key={event._id} event={event} showActions />
                        ))}
                    </div>
                )
            }
        </div>
    );
};

export default EventList;

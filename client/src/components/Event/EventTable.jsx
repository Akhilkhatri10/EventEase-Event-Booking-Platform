import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../../common/StatusBadge";
import { getAllEvents, deleteEvent } from "../../services/eventService";

const EventTable = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const data = await getAllEvents();
            setEvents(data);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to fetch events");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this event?");
        if (!confirmDelete) return;

        try {
            await deleteEvent(id);
            toast.success("Event deleted successfully");
            setEvents((prevEvents) => prevEvents.filter((e) => e._id !== id));
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete event");
        }
    };

    const handleEdit = (id) => navigate(`/admin/events/edit/${id}`);

    useEffect(() => {
        fetchEvents();
    }, []);

    return (
        <div className="overflow-x-auto mt-10">
            <h2 className="text-2xl font-bold mb-4 text-center">All Events</h2>

            {loading ? (
                <p className="text-center text-gray-600">Loading events...</p>
            ) : (
                <table className="min-w-full bg-white border border-gray-200 shadow-sm rounded">
                    <thead>
                        <tr className="bg-gray-100 text-left text-sm">
                            <th className="py-3 px-4 border-b">Title</th>
                            <th className="py-3 px-4 border-b">Date</th>
                            <th className="py-3 px-4 border-b">Status</th>
                            <th className="py-3 px-4 border-b text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map(({ _id, title, date, status }) => (
                            <tr key={_id} className="hover:bg-gray-50 text-sm">
                                <td className="py-2 px-4 border-b">{title}</td>

                                <td className="py-2 px-4 border-b">
                                    {new Date(date).toLocaleDateString()}
                                </td>

                                <td className="py-2 px-4 border-b">
                                    <StatusBadge status={status} />
                                </td>                                

                                <td className="py-2 px-4 border-b text-center">
                                    <button
                                        onClick={() => handleEdit(_id)}
                                        className="bg-blue-600 text-white px-3 py-1 rounded mr-2 hover:bg-blue-700 transition"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(_id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {events.length === 0 && !loading && (
                            <tr>
                                <td colSpan="4" className="text-center py-4 text-gray-500">
                                    No events found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default EventTable;

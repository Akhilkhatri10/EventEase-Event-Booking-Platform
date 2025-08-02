import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
    createEvent,
    updateEvent,
    getSingleEvent
} from "../../services/eventService";

const EventForm = () => {
    const navigate = useNavigate();
    const { eventId } = useParams();
    const isEdit = !!eventId;

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
        location: "",
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchEvent = async () => {
            if (!eventId) return;
            try {
                setLoading(true);
                const response = await getSingleEvent(eventId);
                const event = response.data;

                setFormData({
                    title: event.title,
                    description: event.description,
                    date: event.date?.split("T")[0],
                    location: event.location,
                });
            } catch (err) {
                console.error("Failed to fetch event:", err);
                // Optionally redirect to admin or show toast
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [eventId]);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            if (isEdit) {
                await updateEvent(eventId, formData);
            } else {
                await createEvent(formData);
            }
            navigate("/admin");
        } catch (error) {
            console.error("Submission failed:", error);
            // Optionally show toast error here
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
                {isEdit ? "Edit Event" : "Create New Event"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="title"
                    placeholder="Event Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />

                <textarea
                    name="description"
                    placeholder="Event Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />

                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />

                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    {loading ? "Submitting..." : isEdit ? "Update Event" : "Create Event"}
                </button>
            </form>
        </div>
    );
};

export default EventForm;

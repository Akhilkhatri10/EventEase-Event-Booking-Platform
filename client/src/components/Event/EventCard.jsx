import { format } from "date-fns/format";
import React from "react";
import { Link } from "react-router-dom";

const EventCard = ({ event, showActions = false }) => {

    return (
        <div className="border border-gray-300 rounded-md p-4 shadow hover:shadow-md transition-shadow">
            <h3 className="text-xl font-semibold">{event.title}</h3>
            <p className="text-gray-600 mt-1">
                <span className="font-medium mb-1">Date:</span>{" "}
                {format(new Date(event.date), "dd-MMM-yyyy")}
            </p>
            <p className="text-gray-600 mb-1">
                <span className="font-medium">Location:</span> {event.location}
            </p>
            <p className="text-gray-600 mb-3 line-clamp-3">
                {event.description}
            </p>
            <p className="text-gray-600 mb-1">
                <span className="font-medium">Seats Available:</span>{" "}
                {event.availableSeats}
            </p>

            {showActions && (
                <div className="mt-4 flex gap-2">
                    <Link
                        to={`/events/${event._id}`}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 inline-block"
                    >
                        View Details
                    </Link>
                    {/* Future: Add Admin edit/delete here if needed */}
                </div>
            )}
        </div>
    );
};

export default EventCard;

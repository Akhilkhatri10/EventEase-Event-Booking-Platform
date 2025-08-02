import React from "react";

const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
        case "upcoming":
            return "bg-blue-100 text-blue-700";
        case "completed":
            return "bg-green-100 text-green-700";
        case "cancelled":
            return "bg-red-100 text-red-700";
        default:
            return "bg-gray-100 text-gray-700";
    }
};

const StatusBadge = ({ status = "Unknown" }) => {
    return (
        <span
            className={`
                px-3 py-1 rounded-full text-sm font-medium
                ${getStatusStyles(status)}
            `}
        >
            {status}
        </span>
    );
};

export default StatusBadge;

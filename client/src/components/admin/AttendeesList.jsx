import React from "react";

const AttendeesList = ({ attendees }) => {
    if (!attendees || attendees.length === 0) {
        return <p className="text-gray-600">No attendees registered yet.</p>;
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full table-auto border border-gray-300">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="px-4 py-2 border-b">#</th>
                        <th className="px-4 py-2 border-b">Name</th>
                        <th className="px-4 py-2 border-b">Email</th>
                        <th className="px-4 py-2 border-b">Registered At</th>
                    </tr>
                </thead>
                <tbody>
                    {attendees.map((attendee, index) => (
                        <tr key={attendee._id} className="hover:bg-gray-50">
                            <td className="px-4 py-2 border-b">{index + 1}</td>
                            <td className="px-4 py-2 border-b">{attendee.name}</td>
                            <td className="px-4 py-2 border-b">{attendee.email}</td>
                            <td className="px-4 py-2 border-b">
                                {new Date(attendee.registeredAt).toLocaleString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AttendeesList;

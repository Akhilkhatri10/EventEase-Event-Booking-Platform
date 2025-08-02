// src/components/NavBar.jsx

import { Link } from "react-router-dom";

const NavBar = () => {
    return (
        <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
            <Link to="/" className="text-xl font-bold hover:underline">
                EventEase
            </Link>
            <div className="flex gap-4">
                <Link to="/my-bookings" className="hover:underline">
                    My Bookings
                </Link>
                <Link to="/login" className="hover:underline">
                    Login
                </Link>
                <Link to="/register" className="hover:underline">
                    Register
                </Link>
                <Link to="/admin/dashboard" className="hover:underline">
                    Admin
                </Link>
            </div>
        </nav>
    );
};

export default NavBar;

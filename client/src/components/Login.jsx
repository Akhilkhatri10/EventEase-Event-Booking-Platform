import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setLoading, setUser } from "../redux/slices/authSlice";
import axios from "axios";
import { toast } from "sonner";
import Loader from "../common/Loader";
import { useLocation, useNavigate } from "react-router-dom";

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [redirecting, setRedirecting] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(setLoading(true));

        try {
            const res = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/api/v1/user/login`,
                formData,
                { withCredentials: true }
            );

            if (res?.data?.success) {
                dispatch(setUser(res.data.user));
                toast.success("Login successful!");

                // Smart redirect:
                const from = location.state?.from?.pathname || "/";

                // Show redirect toast and loader
                toast.message("Redirecting to your dashboard...");
                setRedirecting(true);

                setTimeout(() => {
                    navigate(from, { replace: true });
                }, 1500); // Just enough to show feedback

            } else {
                toast.error(res.data.message || "Login failed");
            }

        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");

        } finally {
            dispatch(setLoading(false));
        }
    };

    if (redirecting) {
        <Loader text="Redirecting to dashboard..." />
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;

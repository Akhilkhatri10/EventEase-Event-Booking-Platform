import React, { useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setLoading, setUser } from "../redux/slices/authSlice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(setLoading(true));

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/v1/user/register`,
                formData,
                {
                    withCredentials: true
                } // this ensures cookies are handled properly
            );

            if (res?.data?.success) {
                dispatch(setUser(res.data.user));
                toast.success("Registration successful");
            } else {
                toast.error(res.data.message || "Registration failed");
            }
            navigate("/");

        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Something went wrong");

        } finally {
            dispatch(setLoading(false));
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-6 text-center">Register</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded"
                    required
                />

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
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                    Register
                </button>
            </form>
        </div>
    );
};

export default Register;

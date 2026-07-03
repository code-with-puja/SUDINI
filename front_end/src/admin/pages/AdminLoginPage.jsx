import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserShield, FaEnvelope, FaLock } from "react-icons/fa";
import axios from "axios";

const AdminLoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:8800/api/admin/login",
                {
                    email,
                    password,
                }
            );

            localStorage.setItem("adminLoggedIn", "true");

            alert("Login Successful");

            navigate("/admin");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Invalid Email or Password"
            );
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

            <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8">

                {/* Logo */}
                <div className="flex justify-center mb-4">
                    <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center">
                        <FaUserShield className="text-indigo-600 text-3xl" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-center text-gray-800">
                    Admin Login
                </h1>

                <p className="text-center text-gray-500 mt-2 mb-8">
                    Access your Velora Admin Dashboard
                </p>

                <form onSubmit={handleLogin} className="space-y-5">

                    <div>
                        <label className="block mb-2 text-gray-700">
                            Email
                        </label>

                        <div className="flex items-center border rounded-lg px-3">
                            <FaEnvelope className="text-gray-400" />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full p-3 outline-none"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-gray-700">
                            Password
                        </label>

                        <div className="flex items-center border rounded-lg px-3">
                            <FaLock className="text-gray-400" />
                            <input
                                type="password"
                                placeholder="Enter password"
                                className="w-full p-3 outline-none"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center mt-6 text-gray-500">
                    Don't have an admin account?
                    <button
                        className="text-indigo-600 ml-1 font-medium hover:underline"
                        onClick={() => navigate("/admin/register")}
                    >
                        Register
                    </button>
                </p>

            </div>
        </div>
    );
};

export default AdminLoginPage;
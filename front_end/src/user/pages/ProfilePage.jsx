import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ProfilePage = () => {

    const navigate = useNavigate();
    const [user, setUser] = useState({});

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8800/api/user/profile",
                {
                    withCredentials: true,
                }
            );

            setUser(response.data.user);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-7xl mx-auto">

                {/* Hero Section */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl mb-8">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="flex items-center gap-6">
                            <img
                                src={user.profileImage || "/default-user.png"}
                                alt=""
                                className="w-28 h-28 rounded-full border-4 border-white object-cover"
                            />

                            <div>
                                <h1 className="text-4xl font-bold">
                                    Welcome Back 👋
                                </h1>

                                <h2 className="text-3xl font-semibold mt-2">
                                    {user.name}
                                </h2>

                                <p className="text-indigo-100 mt-1">
                                    {user.email}
                                </p>
                            </div>
                        </div>

                        <div className="bg-white text-gray-800 rounded-2xl p-5 mt-6 md:mt-0 shadow">
                            <h3 className="font-semibold">
                                Member Information
                            </h3>

                            <p className="mt-2">
                                📍 {user.city}
                            </p>

                            <p>
                                🌍 {user.country}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-4 gap-6">

                    {/* Sidebar */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <h2 className="font-bold text-xl mb-6">
                            My Account
                        </h2>

                        <div className="space-y-4">
                            <button
                                className="w-full text-left hover:text-indigo-600"
                            >
                                My Profile
                            </button>

                            <button
                                onClick={() => {
                                    console.log("Orders clicked");
                                    navigate("/orders");
                                }}
                            >
                                My Orders
                            </button>

                            <button
                                className="w-full text-left hover:text-indigo-600"
                            >
                                Wishlist
                            </button>

                            <button
                                className="w-full text-left hover:text-indigo-600"
                            >
                                Addresses
                            </button>
                        </div>
                    </div>

                    {/* Profile Information */}
                    <div className="md:col-span-3 bg-white rounded-2xl shadow-lg p-8">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-bold">
                                Profile Information
                            </h2>

                            <button
                                onClick={() => navigate("/profile/update")}
                                className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
                            >
                                Edit Profile
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">

                            <div>
                                <p className="text-gray-500">Full Name</p>
                                <p className="font-semibold">{user.name}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Email</p>
                                <p className="font-semibold">{user.email}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Phone</p>
                                <p className="font-semibold">{user.phone}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Address</p>
                                <p className="font-semibold">{user.address}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">City</p>
                                <p className="font-semibold">{user.city}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">State</p>
                                <p className="font-semibold">{user.state}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Country</p>
                                <p className="font-semibold">{user.country}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Pincode</p>
                                <p className="font-semibold">{user.pincode}</p>
                            </div>

                        </div>

                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => navigate("/orders")}
                                className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
                            >
                                My Orders
                            </button>

                            <button
                                onClick={() => navigate("/profile/update")}
                                className="bg-green-600 text-white px-5 py-2 rounded-lg"
                            >
                                Edit Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
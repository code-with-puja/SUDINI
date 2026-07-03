import React, { useState, useEffect } from "react";
import axios from "axios";

const EditProfilePage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
  });

  // Put handleSubmit here
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        "http://localhost:8800/api/user/profile/update",
        formData,
        {
          withCredentials: true,
        }
      );

      alert("Profile Updated Successfully");
      console.log(res.data);
    } catch (error) {
      console.log(error.response?.data);
      alert(
        error.response?.data?.message ||
        "Update Failed"
      );
    }
  };
    return (
        <div className="max-w-4xl mx-auto py-10">
            <div className="bg-white shadow-lg rounded-xl p-8">
                <h1 className="text-3xl font-bold mb-6">
                    Edit Profile
                </h1>

                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                />

                <input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                />

                <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                />

                <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                />

                <input
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                />

                <input
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                />

                <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg">
                    Update Profile
                </button>
            </div>
        </div>
    );
};

export default EditProfilePage;
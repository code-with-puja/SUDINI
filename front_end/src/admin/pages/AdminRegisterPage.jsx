import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaCamera,
} from "react-icons/fa";
import axios from "axios";

const AdminRegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    profileImage: null,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8800/api/admin/register",
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
        }
      );

      console.log(response.data);

      alert("Admin Registered Successfully");
      navigate("/admin/verify-otp", {
        state: {
          email: formData.email,
        },
      });
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
          Admin Registration
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block mb-2">Full Name</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaUser className="text-gray-400 mr-3" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2">Email</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaEnvelope className="text-gray-400 mr-3" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2">Password</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaLock className="text-gray-400 mr-3" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2">Phone</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaPhone className="text-gray-400 mr-3" />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2">
              Profile Image (Optional)
            </label>

            <label className="flex items-center justify-center gap-2 border-2 border-dashed border-indigo-300 rounded-lg p-4 cursor-pointer">
              <FaCamera />
              Upload Image

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    profileImage: e.target.files[0],
                  })
                }
              />
            </label>

            {formData.profileImage && (
              <img
                src={URL.createObjectURL(formData.profileImage)}
                alt="Preview"
                className="w-20 h-20 rounded-full mt-3 object-cover"
              />
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg"
          >
            Register Admin
          </button>

          <p className="text-center text-gray-600">
            Already have an admin account?{" "}
            <Link
              to="/admin/login"
              className="text-indigo-600 font-semibold"
            >
              Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default AdminRegisterPage;
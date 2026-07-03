import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import axios from "axios";

const UserRegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    address: "",
    phone: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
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
        "http://localhost:8800/api/user/register",
        formData
      );
      alert(response.data.message);

      navigate("/verify-otp", {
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

  return (<div className="min-h-screen bg-gray-100 py-10 px-4"> <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">

    <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
      User Registration
    </h1>

    <form
      onSubmit={handleSubmit}
      className="grid md:grid-cols-2 gap-5"
    >

      <div>
        <label className="block mb-2 font-medium">
          Full Name
        </label>

        <div className="flex items-center border rounded-lg px-3">
          <FaUser className="text-gray-400 mr-3" />

          <input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Email Address
        </label>

        <div className="flex items-center border rounded-lg px-3">
          <FaEnvelope className="text-gray-400 mr-3" />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Password
        </label>

        <div className="flex items-center border rounded-lg px-3">
          <FaLock className="text-gray-400 mr-3" />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Gender
        </label>

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        >
          <option value="">
            Select Gender
          </option>

          <option value="Male">
            Male
          </option>

          <option value="Female">
            Female
          </option>

          <option value="Other">
            Other
          </option>
        </select>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Phone Number
        </label>

        <div className="flex items-center border rounded-lg px-3">
          <FaPhone className="text-gray-400 mr-3" />

          <input
            type="text"
            name="phone"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Pincode
        </label>

        <input
          type="text"
          name="pincode"
          placeholder="Enter Pincode"
          value={formData.pincode}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block mb-2 font-medium">
          Address
        </label>

        <div className="flex items-center border rounded-lg px-3">
          <FaMapMarkerAlt className="text-gray-400 mr-3" />

          <input
            type="text"
            name="address"
            placeholder="Enter Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full p-3 outline-none"
          />
        </div>
      </div>

      <input
        type="text"
        name="city"
        placeholder="City"
        value={formData.city}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />

      <input
        type="text"
        name="state"
        placeholder="State"
        value={formData.state}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />

      <input
        type="text"
        name="country"
        placeholder="Country"
        value={formData.country}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />

      <button
        type="submit"
        className="md:col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold"
      >
        Register
      </button>

      <div className="md:col-span-2 text-center">
        <p className="text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>

    </form>
  </div>
  </div>


  );
};

export default UserRegisterPage;

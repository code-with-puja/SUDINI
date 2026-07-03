import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaStore,
  FaMapMarkerAlt,
  FaCamera,
} from "react-icons/fa";
import axios from "axios";

const VenderRegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    businessName: "",
    businessType: "",
    profileImage: null,
  });

  const handleChange = (e) => {
    console.log(e.target.name, e.target.value);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const vendorData = new FormData();

    vendorData.append("name", formData.name);
    vendorData.append("email", formData.email);
    vendorData.append("password", formData.password);
    vendorData.append("phone", formData.phone);
    vendorData.append("businessName", formData.businessName);
    vendorData.append("businessType", formData.businessType);


    if (formData.profileImage) {
      vendorData.append("profileImage", formData.profileImage);
    }

    try {
      const response = await axios.post(
        "http://localhost:8800/api/vender/register",
        formData
      );

      alert(response.data.message);

      navigate("/vender/verify-otp", {
        state: {
          email: formData.email,
        },
      });

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
          Vendor Registration
        </h1>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">

          {/* Name */}
          <div>
            <label className="block mb-2 font-medium">Full Name</label>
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

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">Email Address</label>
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

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium">Password</label>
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

          {/* Phone */}
          <div>
            <label className="block mb-2 font-medium">Phone Number</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaPhone className="text-gray-400 mr-3" />
              <input
                type="text"
                name="phone"
                placeholder="Enter Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Business Name */}
          <div>
            <label className="block mb-2 font-medium">Business Name</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaStore className="text-gray-400 mr-3" />
              <input
                type="text"
                name="businessName"
                placeholder="Enter Business Name"
                value={formData.businessName}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Business Type */}
          <div>
            <label className="block mb-2 font-medium">Business Type</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaStore className="text-gray-400 mr-3" />
              <input
                type="text"
                name="businessType"
                placeholder="Books Store"
                value={formData.businessType}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>



          {/* Profile Image */}
          <div>
            <label className="block mb-2 font-medium">
              Profile Image (Optional)
            </label>

            <label className="flex items-center justify-center gap-2 border-2 border-dashed border-indigo-300 rounded-lg p-4 cursor-pointer hover:bg-indigo-50">
              <FaCamera className="text-indigo-600" />
              <span>Upload Profile Image</span>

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
                className="mt-3 w-20 h-20 rounded-full object-cover border"
              />
            )}
          </div>


          <button
            type="submit"
            className="md:col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold"
          >
            Register Vendor
          </button>

          <div className="md:col-span-2 text-center">
            <p className="text-gray-600">
              Already have a vendor account?{" "}
              <Link
                to="/vender/login"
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

export default VenderRegisterPage;
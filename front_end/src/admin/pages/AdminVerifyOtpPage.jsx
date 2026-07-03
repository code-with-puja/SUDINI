import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const AdminVerifyOtpPage = () => {
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8800/api/admin/verify-otp",
        {
          email,
          otp,
        }
      );

      alert(response.data.message);

      navigate("/admin/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "OTP Verification Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-5">
          Verify Email
        </h1>

        <p className="text-center text-gray-500 mb-5">
          OTP sent to {email}
        </p>

        <form onSubmit={handleVerifyOtp}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value)
            }
            className="w-full border p-3 rounded mb-4"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded"
          >
            Verify OTP
          </button>
        </form>

      </div>
    </div>
  );
};

export default AdminVerifyOtpPage;
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const order = location.state?.order;

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white shadow-lg p-10 rounded-xl text-center w-[600px]">

        <h1 className="text-4xl font-bold text-green-600">
          Order Placed Successfully 🎉
        </h1>

        <p className="mt-4 text-gray-500">
          Thank you for shopping with Velora
        </p>

        {order && (
          <div className="mt-6 text-left border-t pt-4">

            <h2 className="text-xl font-semibold mb-3">
              Order Details
            </h2>

            <p>
              <strong>Order ID:</strong> {order._id}
            </p>

            <p>
              <strong>Total Amount:</strong> ₹
              {order.totalAmount}
            </p>

            <p>
              <strong>Payment Method:</strong>{" "}
              {order.paymentMethod}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {order.orderStatus}
            </p>

            <p>
              <strong>Name:</strong>{" "}
              {order.shippingAddress?.fullName}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {order.shippingAddress?.phone}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {order.shippingAddress?.address}
            </p>

          </div>
        )}

        <div className="flex gap-4 justify-center mt-6">



          <button
            onClick={() => navigate("/my-orders")}
            className="bg-green-600 text-white px-6 py-2 rounded-lg"
          >
            View My Orders
          </button>

          <button
            onClick={() => navigate("/shop")}
            className="bg-indigo-600 text-white px-5 py-2 rounded ml-3"
          >
            Continue Shopping
          </button>

        </div>

      </div>
    </div>
  );
};

export default OrderSuccessPage;
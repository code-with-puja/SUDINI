import React, { useEffect, useState } from "react";
import axios from "axios";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8800/api/order/all"
      );

      setOrders(response.data.orders);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">
        My Orders
      </h1>

{orders.length === 0 ? (
  <div className="bg-white p-6 rounded-lg shadow">
    <h2 className="text-xl font-semibold">
      No Orders Found
    </h2>

    <p className="text-gray-500 mt-2">
      You haven't placed any orders yet.
    </p>
  </div>
) : (
  orders.map((order) => (
    <div
      key={order._id}
      className="bg-white shadow-lg rounded-lg p-5 mb-5"
    >
      <p>
        <strong>Order ID:</strong> {order._id}
      </p>

      <p>
        <strong>Total Amount:</strong> ₹
        {order.totalAmount}
      </p>

      <p>
        <strong>Payment:</strong>
        {" "}
        {order.paymentMethod}
      </p>

      <p>
        <strong>Status:</strong>
        {" "}
        {order.orderStatus}
      </p>

      <p>
        <strong>Address:</strong>
        {" "}
        {order.shippingAddress?.address}
      </p>
    </div>
  ))
)}
    </div>
  );
};

export default MyOrdersPage;
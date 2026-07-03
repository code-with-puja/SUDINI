import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [shippingData, setShippingData] = useState({
    fullName: "",
    address: "",
    phone: "",
  });

  const handlePlaceOrder = async () => {
    try {

      const cart =
        JSON.parse(localStorage.getItem("cart")) || [];
      console.log(cart);
      const orderData = {
        items: cart,
        shippingAddress: shippingData,
        paymentMethod: "COD",
        totalAmount: cart.reduce(
          (total, item) => total + Number(item.price || 0),
          0
        ),
      };

      console.log("Cart:", cart);
      console.log("OrderData:", orderData);

      const response = await axios.post(
        "http://localhost:8800/api/order/create",
        orderData,
        {
          withCredentials: true,
        }
      );

      alert("Order Placed Successfully");

      localStorage.removeItem("cart");

      navigate("/order-success", {
        state: {
          order: response.data.order,
        }
      });
    } catch (error) {
      console.log("Order Error:", error);

      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
        "Order Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <div className="bg-white shadow-lg p-10 rounded-xl w-[500px]">
        <h1 className="text-3xl font-bold mb-6">
          Checkout
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={shippingData.fullName}
          onChange={(e) =>
            setShippingData({
              ...shippingData,
              fullName: e.target.value,
            })
          }
          className="w-full border p-3 mb-4 rounded"
        />

        <input
          type="text"
          placeholder="Address"
          value={shippingData.address}
          onChange={(e) =>
            setShippingData({
              ...shippingData,
              address: e.target.value,
            })
          }
          className="w-full border p-3 mb-4 rounded"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={shippingData.phone}
          onChange={(e) =>
            setShippingData({
              ...shippingData,
              phone: e.target.value,
            })
          }
          className="w-full border p-3 mb-4 rounded"
        />

        <button
          onClick={handlePlaceOrder}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
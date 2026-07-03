import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


/* =========================
   CART PAGE
========================= */

const CartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(items);
  }, []);

  const handleSomething = () => {
    console.log("test");
  };


  return (
    <div className="max-w-7xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-8">My Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow rounded-xl p-4"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-60 w-full object-cover rounded-lg"
              />

              <h2 className="text-xl font-semibold mt-4">
                {item.title}
              </h2>

              <p className="text-gray-600">
                {item.author}
              </p>

              <p className="text-indigo-600 font-bold mt-2">
                {item.price}
              </p>

              <button
                onClick={() => navigate("/checkout")}
                className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


export default CartPage;
import React from "react";

const DashboardPage = () => {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-8">
        Vendor Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-5">

        <div className="bg-white p-5 rounded shadow">
          <h2>Total Books</h2>
          <p className="text-3xl font-bold">0</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h2>Total Orders</h2>
          <p className="text-3xl font-bold">0</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h2>Total Revenue</h2>
          <p className="text-3xl font-bold">₹0</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h2>Low Stock</h2>
          <p className="text-3xl font-bold">0</p>
        </div>

      </div>

    </div>
  );
};

export default DashboardPage;